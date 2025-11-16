export const formatNumber = n =>
  Number(n || 0).toLocaleString("es-PE", { maximumFractionDigits: 2 });

export const formatDate = d => (d || "").slice(0, 10);
