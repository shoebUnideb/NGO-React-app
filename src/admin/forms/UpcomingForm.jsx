import React from 'react';
import FormShell from '../FormShell';
import TextField from '../fields/TextField';
import TextAreaField from '../fields/TextAreaField';
import ImageField from '../fields/ImageField';
import DateField from '../fields/DateField';
import ListField from '../fields/ListField';
import { useJsonFile } from '../useJsonFile';
import { formatDate, formatDateRange, todayString } from '../../utils/formatDate';

const generateSlug = (existingSlugs) => {
  let slug;
  do {
    slug = Math.random().toString(36).slice(2, 8);
  } while (existingSlugs.includes(slug));
  return slug;
};

// Only a hint for the admin — the public site never hides a project on its own.
const hasPassed = (project) => {
  const last = project.endDate || project.startDate;
  return !!last && last < todayString();
};

const UpcomingForm = () => {
  const { data, setData, loading, saving, error, success, save } =
    useJsonFile('src/data/upcoming.json', 'Update Upcoming Projects via admin panel');

  if (loading || !data) return <FormShell title="Upcoming Projects" loading={loading} error={error} />;

  const set = (key, value) => setData((prev) => ({ ...prev, [key]: value }));

  const newProject = () => ({
    slug: generateSlug(data.projects.map((p) => p.slug)),
    title: '',
    coverImage: '',
    startDate: '',
    endDate: '',
    location: '',
    venue: '',
    description: '',
    applyText: '',
    applyLink: '',
    images: [],
    updates: [],
  });

  return (
    <FormShell title="Upcoming Projects" loading={loading} saving={saving} error={error} success={success} onSave={save}>
      <section className="admin-section">
        <h2>Page Header</h2>
        <TextField label="Page Title" value={data.pageTitle} onChange={(v) => set('pageTitle', v)} />
        <TextField label="Subtitle" value={data.pageSubtitle} onChange={(v) => set('pageSubtitle', v)} />
        <TextField
          label="Message shown when there are no upcoming projects"
          value={data.emptyMessage}
          onChange={(v) => set('emptyMessage', v)}
        />
      </section>

      <ListField
        label="Upcoming Projects"
        items={data.projects}
        onChange={(projects) => set('projects', projects)}
        newItem={newProject}
        itemLabel={(item) => {
          if (!item.title) return '';
          return hasPassed(item) ? `${item.title} (date passed)` : item.title;
        }}
        itemImage={(item) => item.coverImage}
        view="grid"
        renderItem={(item, update) => {
          const folder = `upcoming/${item.slug}`;
          const endBeforeStart = item.startDate && item.endDate && item.endDate < item.startDate;
          return (
            <>
              <p className="admin-hint">
                Public page: <code>/upcoming/{item.slug}</code>
                {hasPassed(item) && ' — this project\'s date has passed. Delete it when you no longer want it on the site.'}
              </p>

              <TextField label="Title" value={item.title} onChange={(v) => update({ ...item, title: v })} />
              <ImageField
                label="Cover Image (shown on the card and at the top of the page)"
                value={item.coverImage}
                onChange={(v) => update({ ...item, coverImage: v })}
                folder={folder}
              />

              <div className="admin-field-row">
                <DateField label="Start Date" value={item.startDate} onChange={(v) => update({ ...item, startDate: v })} />
                <DateField label="End Date (optional)" value={item.endDate} onChange={(v) => update({ ...item, endDate: v })} />
              </div>
              {endBeforeStart && <p className="admin-field-error admin-field-row-error">End date is before the start date.</p>}
              {item.startDate && !endBeforeStart && (
                <p className="admin-hint">Shown on the site as: <strong>{formatDateRange(item.startDate, item.endDate)}</strong></p>
              )}
              {!item.startDate && (
                <p className="admin-hint">Leave the dates empty if they aren't fixed yet — the site will show "Dates to be announced".</p>
              )}

              <TextField label="Location (e.g. Budapest, Hungary)" value={item.location} onChange={(v) => update({ ...item, location: v })} />
              <TextField label="Venue (optional)" value={item.venue} onChange={(v) => update({ ...item, venue: v })} />
              <TextAreaField
                label="Description (leave a blank line between paragraphs)"
                value={item.description}
                onChange={(v) => update({ ...item, description: v })}
                rows={8}
              />

              <div className="admin-field-row">
                <TextField
                  label="Apply/Register Button Text (optional)"
                  value={item.applyText}
                  placeholder="e.g. Apply now"
                  onChange={(v) => update({ ...item, applyText: v })}
                />
                <TextField
                  label="Apply/Register Link (optional)"
                  value={item.applyLink}
                  placeholder="https://… or mailto:…"
                  onChange={(v) => update({ ...item, applyLink: v })}
                />
              </div>
              {(item.applyText && !item.applyLink) || (!item.applyText && item.applyLink) ? (
                <p className="admin-hint">The button only shows when both its text and link are filled in.</p>
              ) : null}

              <ListField
                label="Updates (newest first — shown as a timeline on the project's page)"
                items={item.updates}
                onChange={(updates) => update({ ...item, updates })}
                newItem={() => ({ date: todayString(), title: '', text: '' })}
                itemLabel={(u, i) => [formatDate(u.date), u.title].filter(Boolean).join(' — ') || `Update ${i + 1}`}
                renderItem={(u, updateEntry) => (
                  <>
                    <DateField label="Date" value={u.date} onChange={(v) => updateEntry({ ...u, date: v })} />
                    <TextField label="Title" value={u.title} onChange={(v) => updateEntry({ ...u, title: v })} />
                    <TextAreaField label="Text" value={u.text} onChange={(v) => updateEntry({ ...u, text: v })} rows={4} />
                  </>
                )}
              />

              <ListField
                label="More Images (shown as a photo gallery on the project's page)"
                items={item.images}
                onChange={(images) => update({ ...item, images })}
                newItem={() => ''}
                itemLabel={(img, i) => (img && img.split('/').pop()) || `Image ${i + 1}`}
                renderItem={(img, updateImage) => (
                  <ImageField label="Image" value={img} onChange={updateImage} folder={folder} />
                )}
              />
            </>
          );
        }}
      />
    </FormShell>
  );
};

export default UpcomingForm;
