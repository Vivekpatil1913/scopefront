import { useEffect, useState } from 'react';
import { masterService } from '../../services/authService';
import { SelectField } from './Field';

/**
 * Cascading location selector: Country → State → District → City (+ optional College).
 * Country is system-level (India) and shown read-only.
 *
 * Controlled:
 *   value    = { stateId, districtId, cityId, collegeId }
 *   onChange = (patch) => void   // parent merges; children auto-reset on parent change
 */
export default function LocationSelect({
  value = {}, onChange, errors = {}, required = {}, includeCity = true, includeCollege = false, gridClass = 'grid gap-4 sm:grid-cols-2',
}) {
  const [country, setCountry] = useState(null);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [cities, setCities] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [busy, setBusy] = useState({ states: true, districts: false, cities: false });

  // Country (India) + its states
  useEffect(() => {
    masterService.countries().then((cs) => setCountry(cs[0] || null)).catch(() => {});
    masterService.states().then(setStates).catch(() => setStates([])).finally(() => setBusy((b) => ({ ...b, states: false })));
  }, []);

  // States → Districts
  useEffect(() => {
    if (!value.stateId) { setDistricts([]); return; }
    setBusy((b) => ({ ...b, districts: true }));
    masterService.districts(value.stateId).then(setDistricts).catch(() => setDistricts([]))
      .finally(() => setBusy((b) => ({ ...b, districts: false })));
  }, [value.stateId]);

  // District → Cities (+ Colleges)
  useEffect(() => {
    if (!value.districtId) { setCities([]); setColleges([]); return; }
    if (includeCity) {
      setBusy((b) => ({ ...b, cities: true }));
      masterService.cities(value.districtId).then(setCities).catch(() => setCities([]))
        .finally(() => setBusy((b) => ({ ...b, cities: false })));
    }
    if (includeCollege) masterService.colleges(value.districtId).then(setColleges).catch(() => setColleges([]));
  }, [value.districtId, includeCity, includeCollege]);

  return (
    <div className={gridClass}>
      <SelectField label="Country" required value={country?.id || ''} disabled>
        <option value={country?.id || ''}>{country ? country.name : 'India'}</option>
      </SelectField>

      <SelectField label="State" required={required.stateId} error={errors.stateId}
        value={value.stateId || ''} disabled={busy.states}
        onChange={(e) => onChange({ stateId: e.target.value, districtId: '', cityId: '', collegeId: '' })}>
        <option value="">{busy.states ? 'Loading…' : 'Select state'}</option>
        {states.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </SelectField>

      <SelectField label="District" required={required.districtId} error={errors.districtId}
        value={value.districtId || ''} disabled={!value.stateId || busy.districts}
        onChange={(e) => onChange({ districtId: e.target.value, cityId: '', collegeId: '' })}>
        <option value="">{!value.stateId ? 'Select a state first' : busy.districts ? 'Loading…' : districts.length ? 'Select district' : 'No districts'}</option>
        {districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
      </SelectField>

      {includeCity && (
        <SelectField label="City" required={required.cityId} error={errors.cityId}
          value={value.cityId || ''} disabled={!value.districtId || busy.cities}
          onChange={(e) => onChange({ cityId: e.target.value })}>
          <option value="">{!value.districtId ? 'Select a district first' : busy.cities ? 'Loading…' : cities.length ? 'Select city' : 'No cities'}</option>
          {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </SelectField>
      )}

      {includeCollege && (
        <SelectField label="College" className={includeCity ? 'sm:col-span-2' : ''} error={errors.collegeId}
          value={value.collegeId || ''} disabled={!value.districtId}
          onChange={(e) => onChange({ collegeId: e.target.value })}>
          <option value="">{!value.districtId ? 'Select a district first' : colleges.length ? 'Select college (optional)' : 'No colleges'}</option>
          {colleges.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </SelectField>
      )}
    </div>
  );
}
