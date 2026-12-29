# Hevy Intelligence
Windows Node 20.14 npm 10. Run npm ci then npm run dev and open the printed loopback address. Restart after edits. npm run check and npm test validate locally.
Load synthetic data or import UTF-8 comma CSV up to 5 MB / 50000 sets. Example schema

```
start_time,exercise_title,set_index,set_type,reps,weight_kg
"1 Jan 2025, 09:00:00",Press,0,normal,8,60
```
Use English month abbreviations, unique index per start and exercise, normal/warmup/failure/dropset and one weight column (weight_lbs also accepted). Blank reps or loads allowed. Additional columns ignored. Choose a loaded exercise and matching rep count. Import a full snapshot each time. Back up history.sqlite while stopped before replacing data. Plaintext local storage accessible to local processes. Delete dataset removes logical rows only.
