/**
 * Emplacements réservés — dimensions fixes comme sur la maquette PDF.
 * Contenu vide visuel ; libellé accessible pour le lecteur d'écran.
 */
export function PdfSlot({ className = '', label = 'Emplacement visuel', children }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex shrink-0 items-center justify-center border border-dashed border-white/25 bg-white/[0.04] ${className}`}
    >
      {children}
    </div>
  );
}
