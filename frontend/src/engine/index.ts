// @ts-nocheck
import DST from './renderers/destruction'
import MTX from './renderers/matrix'
import GLT from './renderers/glitches'
import APR from './renderers/transitions'
import PRT from './renderers/particles'
import FIR from './renderers/fire_smoke_energy'
import GLS from './renderers/glass_crystals'
import NEO from './renderers/neon_glow'
import PHY from './renderers/physics_geometry'
import FUT from './renderers/futuristic'
export const CATS={DST:'Разрушение и раскол',MTX:'Матрица и цифровые',GLT:'Глитчи и искажения',APR:'Появление и исчезновение',PRT:'Частицы и взрывы',FIR:'Огонь, дым и энергия',GLS:'Стекло и кристаллы',NEO:'Неон и свечение',PHY:'Физика и геометрия',FUT:'Футуристические'};
export const EFFECTS=[...DST,...MTX,...GLT,...APR,...PRT,...FIR,...GLS,...NEO,...PHY,...FUT]
