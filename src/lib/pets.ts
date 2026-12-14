export const variants = ['Normal', 'Golden', 'Rainbow'] as const
export type Variant = (typeof variants)[number]

const petNames = [
  'Huge Gargoyle Dragon',
  'Huge Forest Wyvern',
  'Huge Pumpkin Cat',
  'Huge M-10 Prototype',
  'Huge M-2 Prototype',
  'Huge Witch Wolf',
  'Huge Peppermint Angelus',
  'Huge Easter Angelus',
  'Huge Lucki Monkey',
  'Huge Lucki Tiger',
  'Huge Icy Phoenix',
  'Huge Ice Snake',
  'Huge Vampire Cat',
  'Huge Turtle',
  'Huge Sun Angelus',
  'Huge Fox',
  'Huge Tech Chest Mimic',
  'Huge Cyborg Dragon',
  'Huge Diamond Cat',
  'Huge Scary Corgi',
  'Huge Scary Cat',
  'Huge Skeleton',
  'Huge Hell Rock',
  'Huge Rainbow Unicorn',
  'Huge Super Corgi',
  'Huge Storm Agony',
  'Huge Pony',
  'Huge Cat',
] as const

export type PetName = (typeof petNames)[number]
type EntryDetails = { image?: string; value?: string; demand?: string }

const overrides: Partial<Record<PetName, Partial<Record<Variant, EntryDetails>>>> = {}

const verifiedIcons: Record<Variant, readonly PetName[]> = {
  Normal: [
    'Huge Gargoyle Dragon', 'Huge Forest Wyvern', 'Huge Pumpkin Cat',
    'Huge M-10 Prototype', 'Huge Turtle', 'Huge Sun Angelus',
    'Huge Tech Chest Mimic', 'Huge Cyborg Dragon', 'Huge Diamond Cat',
    'Huge Scary Corgi', 'Huge Scary Cat', 'Huge Skeleton', 'Huge Hell Rock',
    'Huge Rainbow Unicorn', 'Huge Super Corgi', 'Huge Storm Agony',
    'Huge Pony', 'Huge Cat',
  ],
  Golden: [
    'Huge Gargoyle Dragon', 'Huge Forest Wyvern', 'Huge Pumpkin Cat',
    'Huge Turtle', 'Huge Tech Chest Mimic', 'Huge Cyborg Dragon',
    'Huge Diamond Cat', 'Huge Scary Corgi', 'Huge Scary Cat', 'Huge Skeleton',
    'Huge Hell Rock', 'Huge Rainbow Unicorn', 'Huge Super Corgi',
    'Huge Storm Agony', 'Huge Pony',
  ],
  Rainbow: [],
}

function petSlug(name: PetName) {
  return name.toLowerCase().replaceAll(' ', '-')
}

export const pets = variants.flatMap((variant) =>
  petNames.map((name) => {
    const id = `${petSlug(name)}-${variant.toLowerCase()}`
    const details = overrides[name]?.[variant]

    return {
      id,
      name,
      variant,
      image: details?.image ?? (verifiedIcons[variant].includes(name) ? `/img/pets/${id}.webp` : undefined),
      value: details?.value ?? '???',
      demand: details?.demand ?? 'N/A',
    }
  }),
)
