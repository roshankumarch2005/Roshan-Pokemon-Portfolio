// 100% original custom geometric pixel-art and vector sprites (zero copyrighted assets)

export function CaptureCapsuleIcon({ size = 22, accent = '#DC2626', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Octagonal hardware capture core — distinct from Nintendo circular sphere */}
      <polygon
        points="7,2 17,2 22,7 22,12 2,12 2,7"
        fill={accent}
        stroke="#090B0D"
        strokeWidth="2"
      />
      <polygon
        points="2,12 22,12 22,17 17,22 7,22 2,17"
        fill="#F2EFE9"
        stroke="#090B0D"
        strokeWidth="2"
      />
      <rect x="2" y="10.5" width="20" height="3" fill="#090B0D" />
      <rect x="9" y="9" width="6" height="6" fill="#EAB308" stroke="#090B0D" strokeWidth="2" />
      <rect x="11" y="11" width="2" height="2" fill="#090B0D" />
    </svg>
  );
}

export function StarterSprite({ id, size = 76 }) {
  if (id === 'verdant') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        className="pixel-render"
        shapeRendering="crispEdges"
        aria-label="Verdant Bio-Vision Companion Sprite"
      >
        {/* Top MRI leaf antenna */}
        <rect x="7" y="1" width="2" height="2" fill="#22C55E" />
        <rect x="5" y="2" width="2" height="2" fill="#16A34A" />
        <rect x="9" y="2" width="2" height="2" fill="#16A34A" />
        {/* Head & armored shell */}
        <rect x="4" y="4" width="8" height="7" fill="#14532D" />
        <rect x="5" y="4" width="6" height="5" fill="#16A34A" />
        <rect x="3" y="6" width="10" height="5" fill="#16A34A" />
        {/* Scanner visor eyes */}
        <rect x="4" y="6" width="8" height="3" fill="#090B0D" />
        <rect x="5" y="7" width="2" height="1" fill="#2DD4BF" />
        <rect x="9" y="7" width="2" height="1" fill="#2DD4BF" />
        {/* Undershell & legs */}
        <rect x="5" y="10" width="6" height="3" fill="#86EFAC" />
        <rect x="4" y="12" width="2" height="2" fill="#14532D" />
        <rect x="10" y="12" width="2" height="2" fill="#14532D" />
        <rect x="1" y="7" width="2" height="2" fill="#0D9488" />
        <rect x="13" y="7" width="2" height="2" fill="#0D9488" />
      </svg>
    );
  }

  if (id === 'ignibit') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        className="pixel-render"
        shapeRendering="crispEdges"
        aria-label="Ignibit Pyro Full-Stack Companion Sprite"
      >
        {/* Flame crest */}
        <rect x="7" y="1" width="2" height="2" fill="#FACC15" />
        <rect x="6" y="2" width="4" height="2" fill="#EF4444" />
        {/* Crimson chassis */}
        <rect x="4" y="4" width="8" height="7" fill="#991B1B" />
        <rect x="5" y="4" width="6" height="6" fill="#DC2626" />
        {/* Eyes */}
        <rect x="5" y="6" width="2" height="2" fill="#090B0D" />
        <rect x="9" y="6" width="2" height="2" fill="#090B0D" />
        <rect x="5" y="6" width="1" height="1" fill="#FEF08A" />
        <rect x="9" y="6" width="1" height="1" fill="#FEF08A" />
        {/* Gold chest core & tail spark */}
        <rect x="6" y="9" width="4" height="3" fill="#FACC15" />
        <rect x="7" y="10" width="2" height="1" fill="#DC2626" />
        <rect x="4" y="12" width="2" height="2" fill="#7F1D1D" />
        <rect x="10" y="12" width="2" height="2" fill="#7F1D1D" />
        <rect x="12" y="8" width="2" height="2" fill="#EA580C" />
        <rect x="13" y="6" width="2" height="2" fill="#FACC15" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className="pixel-render"
      shapeRendering="crispEdges"
      aria-label="Voltix Signal Companion Sprite"
    >
      {/* Twin signal antennas */}
      <rect x="4" y="1" width="1" height="3" fill="#CA8A04" />
      <rect x="11" y="1" width="1" height="3" fill="#CA8A04" />
      <rect x="4" y="1" width="2" height="1" fill="#FEF08A" />
      <rect x="10" y="1" width="2" height="1" fill="#FEF08A" />
      {/* Gold mech body */}
      <rect x="4" y="4" width="8" height="7" fill="#A16207" />
      <rect x="5" y="4" width="6" height="6" fill="#EAB308" />
      {/* Cheek capacitors & visor */}
      <rect x="4" y="8" width="2" height="2" fill="#DC2626" />
      <rect x="10" y="8" width="2" height="2" fill="#DC2626" />
      <rect x="5" y="6" width="2" height="2" fill="#090B0D" />
      <rect x="9" y="6" width="2" height="2" fill="#090B0D" />
      <rect x="5" y="6" width="1" height="1" fill="#FFFFFF" />
      <rect x="9" y="6" width="1" height="1" fill="#FFFFFF" />
      {/* Lightning core & boots */}
      <rect x="7" y="9" width="2" height="3" fill="#2563EB" />
      <rect x="4" y="12" width="2" height="2" fill="#713F12" />
      <rect x="10" y="12" width="2" height="2" fill="#713F12" />
      <rect x="1" y="7" width="3" height="2" fill="#EAB308" />
      <rect x="12" y="7" width="3" height="2" fill="#EAB308" />
    </svg>
  );
}

export function GymBadgeEmblem({ type, color = '#DC2626', size = 44 }) {
  const stroke = '#090B0D';
  switch (type) {
    case 'anvil':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <polygon points="16,2 29,9 29,23 16,30 3,23 3,9" fill={color} stroke={stroke} strokeWidth="2.5" />
          <polygon points="10,12 22,12 20,17 23,22 9,22 12,17" fill="#F2EFE9" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'voxel':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill={color} stroke={stroke} strokeWidth="2.5" />
          <polygon points="16,7 24,11.5 16,16 8,11.5" fill="#F2EFE9" stroke={stroke} strokeWidth="1.5" />
          <polygon points="8,11.5 16,16 16,25 8,20.5" fill="#99F6E4" stroke={stroke} strokeWidth="1.5" />
          <polygon points="24,11.5 24,20.5 16,25 16,16" fill="#CCFBF1" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'prism':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <rect x="4" y="4" width="24" height="24" transform="rotate(45 16 16)" fill={color} stroke={stroke} strokeWidth="2.5" />
          <polygon points="16,8 23,21 9,21" fill="#F2EFE9" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'shield':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <polygon points="5,4 27,4 27,18 16,29 5,18" fill={color} stroke={stroke} strokeWidth="2.5" />
          <rect x="13.5" y="9" width="5" height="11" fill="#F2EFE9" />
          <rect x="10" y="12" width="12" height="5" fill="#F2EFE9" />
        </svg>
      );
    case 'peak':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <polygon points="16,2 29,26 3,26" fill={color} stroke={stroke} strokeWidth="2.5" />
          <polygon points="16,9 22,22 10,22" fill="#F2EFE9" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <polygon points="9,3 23,3 29,16 23,29 9,29 3,16" fill={color} stroke={stroke} strokeWidth="2.5" />
          <rect x="11" y="11" width="10" height="10" fill="#F2EFE9" stroke={stroke} strokeWidth="2" />
          <rect x="14" y="14" width="4" height="4" fill={color} />
        </svg>
      );
  }
}
