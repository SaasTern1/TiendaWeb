export type ProvinceLocations = {
  province: string
  districts: string[]
}

export const PANAMA_LOCATIONS: ProvinceLocations[] = [
  {
    province: 'Bocas del Toro',
    districts: ['Almirante', 'Bocas del Toro', 'Changuinola', 'Chiriquí Grande'],
  },
  {
    province: 'Chiriquí',
    districts: [
      'Alanje',
      'Barú',
      'Boquerón',
      'Boquete',
      'Bugaba',
      'David',
      'Dolega',
      'Gualaca',
      'Remedios',
      'Renacimiento',
      'San Félix',
      'San Lorenzo',
      'Tierras Altas',
      'Tolé',
    ],
  },
  {
    province: 'Coclé',
    districts: ['Aguadulce', 'Antón', 'La Pintada', 'Natá', 'Olá', 'Penonomé'],
  },
  {
    province: 'Colón',
    districts: ['Colón', 'Chagres', 'Donoso', 'Omar Torrijos Herrera', 'Portobelo', 'Santa Isabel'],
  },
  {
    province: 'Darién',
    districts: ['Chepigana', 'Pinogana', 'Santa Fe'],
  },
  {
    province: 'Herrera',
    districts: ['Chitré', 'Las Minas', 'Los Pozos', 'Ocú', 'Parita', 'Pesé', 'Santa María'],
  },
  {
    province: 'Los Santos',
    districts: ['Guararé', 'Las Tablas', 'Los Santos', 'Macaracas', 'Pedasí', 'Pocrí', 'Tonosí'],
  },
  {
    province: 'Panamá',
    districts: ['Chepo', 'Chimán', 'Panamá', 'San Miguelito', 'Taboga'],
  },
  {
    province: 'Panamá Oeste',
    districts: ['Arraiján', 'Balboa', 'Capira', 'Chame', 'La Chorrera', 'San Carlos'],
  },
  {
    province: 'Veraguas',
    districts: [
      'Atalaya',
      'Calobre',
      'Cañazas',
      'La Mesa',
      'Las Palmas',
      'Mariato',
      'Montijo',
      'Río de Jesús',
      'San Francisco',
      'Santa Fe',
      'Santiago',
      'Soná',
    ],
  },
  {
    province: 'Comarca Guna Yala',
    districts: ['Guna Yala'],
  },
  {
    province: 'Comarca Emberá-Wounaan',
    districts: ['Cémaco', 'Sambú'],
  },
  {
    province: 'Comarca Naso Tjër Di',
    districts: ['Naso Tjër Di'],
  },
]

export const districtsForProvince = (province: string) =>
  PANAMA_LOCATIONS.find((item) => item.province === province)?.districts ?? []
