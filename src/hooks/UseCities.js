import { useEffect, useState } from "react";
import axios from "axios";

const norm = (s = "") =>
  s.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const latestPopulation = (populationCounts = []) => {
  if (!Array.isArray(populationCounts) || populationCounts.length === 0) return null;
  const sorted = [...populationCounts].sort((a, b) => Number(b.year) - Number(a.year));
  const first = sorted[0];
  const val = typeof first.value === "string" ? Number(String(first.value).replace(/,/g, "")) : Number(first.value);
  return Number.isFinite(val) ? val : null;
};

export default function useCities() {
  const [raw, setRaw] = useState([]);
  const [status, setStatus] = useState({ loading: true, error: null });

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setStatus({ loading: true, error: null });
        const { data } = await axios.get(
          "https://countriesnow.space/api/v0.1/countries/population/cities",
          { timeout: 20000 }
        );
        if (!alive) return;
        const rows = Array.isArray(data?.data) ? data.data : [];
        setRaw(
          rows.map((r) => ({
            city: r.city ?? "",
            country: r.country ?? "",
            population: latestPopulation(r.populationCounts),
            _city: norm(r.city),
            _country: norm(r.country),
          }))
        );
        setStatus({ loading: false, error: null });
      } catch {
        setStatus({ loading: false, error: "No se pudieron descargar los datos." });
      }
    })();
    return () => { alive = false; };
  }, []);

  return { raw, status };
}
