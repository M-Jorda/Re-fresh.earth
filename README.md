# Re-Fresh.Earth

**1st place, NASA Space Apps Challenge Málaga 2025.**

Re-Fresh.Earth is a proof of concept for a predictive climate platform for cities. Planners and citizens
place green zones on a 3D model of Málaga and see how they change local temperature, on top of
real NASA satellite data.

## What it does

- **3D city heat map.** A 3D model of Málaga with a surface-temperature grid laid over it, built from
  Landsat Collection 2 thermal data. Pick any month from 2014 to 2024 to load that month's grid.
- **Scenario simulation.** Click "Add Green Zone" to place green areas anywhere on the city. Each one cools the
  cells around it, strongest at its base and fading with distance, and the average temperature updates live.
- **Problem analysis, technical documentation, business plan and case studies** pages explaining the
  urban heat island problem and the platform.

## How it works

1. **Data.** Landsat Collection 2 surface temperature over Málaga, processed into one CSV grid per month
   (`public/processed_data/`, about 120 months).
2. **Rendering.** Next.js and React Three Fiber draw the city model and colour each grid cell by temperature.
3. **Cooling model.** In this proof of concept, the temperature drop around a green zone is an approximation
   (up to -5 °C, falling to zero with distance).
4. **Machine-learning design (not built).** The technical documentation describes the planned model: Landsat thermal data aligned
   with HLS vegetation indices (NDVI, EVI, SAVI) on a 30 m grid, a Random Forest trained with spatial
   cross-validation, and predictions of temperature for new green areas. This model has not been built, so the
   simulator uses the approximation above.

## Stack

Next.js 15 · React 19 · TypeScript · Three.js / React Three Fiber / Drei · Tailwind CSS · NASA Landsat data

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The simulator is at `/theproject`.
