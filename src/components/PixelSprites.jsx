// Tactile vector Poké Ball, Great/Ultra accents & Gym Badges

export function PokeBallIcon({ size = 26, accent = '#DC2626', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Crisp hardware-cut octagonal Poké Ball */}
      <polygon
        points="6,2 18,2 22,6 22,12 2,12 2,6"
        fill={accent}
        stroke="#090B0D"
        strokeWidth="2"
      />
      <polygon
        points="2,12 22,12 22,18 18,22 6,22 2,18"
        fill="#F2EFE9"
        stroke="#090B0D"
        strokeWidth="2"
      />
      <rect x="2" y="10.5" width="20" height="3" fill="#090B0D" />
      <rect x="8.5" y="8.5" width="7" height="7" fill="#F2EFE9" stroke="#090B0D" strokeWidth="2" />
      <rect x="10.5" y="10.5" width="3" height="3" fill="#090B0D" />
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
