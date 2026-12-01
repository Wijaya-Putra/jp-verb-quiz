import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import { sceneForms, type Rules, type Scene, type WordsMap } from '@/engine'
import favour from '../../../content/scenes/favour.json'
import invitation from '../../../content/scenes/invitation.json'
import morning from '../../../content/scenes/morning.json'
import museum from '../../../content/scenes/museum.json'
import phoneCall from '../../../content/scenes/phone-call.json'
import restaurant from '../../../content/scenes/restaurant.json'
import school from '../../../content/scenes/school.json'
import shopping from '../../../content/scenes/shopping.json'
import station from '../../../content/scenes/station.json'
import weekend from '../../../content/scenes/weekend.json'

/** Every Scene in content/scenes/, easiest first. A new Scene file must be added here (a test checks this). */
export const SCENES: Array<{ slug: string; scene: Scene }> = [
  { slug: 'restaurant', scene: restaurant },
  { slug: 'weekend', scene: weekend },
  { slug: 'morning', scene: morning },
  { slug: 'shopping', scene: shopping },
  { slug: 'station', scene: station },
  { slug: 'invitation', scene: invitation },
  { slug: 'school', scene: school },
  { slug: 'favour', scene: favour },
  { slug: 'phone-call', scene: phoneCall },
  { slug: 'museum', scene: museum },
]

/** The Forms of the target Words of every Scene. */
export const SCENE_FORMS = sceneForms(
  SCENES.map((s) => s.scene),
  wordsData as unknown as WordsMap,
  rulesData as unknown as Rules,
)
