import { Check } from 'lucide-react';
import { QUESTIONNAIRE_PROFILES } from '../domain/questionnaire';
import type { QuestionnaireSize } from '../domain/types';

export function QuestionnairePicker({ size, onChange }: {
  size: QuestionnaireSize;
  onChange: (size: QuestionnaireSize) => void;
}) {
  const current = QUESTIONNAIRE_PROFILES.find((profile) => profile.size === size)!;
  return <fieldset className="questionnaire-picker">
    <legend>À chacun son rythme.</legend>
    <div className="questionnaire-profile-options">
      {QUESTIONNAIRE_PROFILES.map((profile) => <label
        key={profile.size}
        className={`questionnaire-profile ${profile.size === size ? 'selected' : ''}`}
      >
        <input type="radio" name="questionnaire-size" value={profile.size}
          checked={profile.size === size} onChange={() => onChange(profile.size)} />
        <span className="profile-question-count">{profile.size}<span>questions</span></span>
        <strong>{profile.label}</strong>
        <small>{profile.estimatedMinutes}</small>
        {profile.size === size && <Check className="profile-check" size={16} aria-hidden="true" />}
      </label>)}
    </div>
    <p className="profile-description" aria-live="polite">{current.description} Vous pouvez prolonger le parcours sans recommencer.</p>
  </fieldset>;
}
