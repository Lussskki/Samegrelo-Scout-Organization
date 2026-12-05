// The admin panel keeps the exact styles it had before the redesign:
// old site styles first, then Admin.css (imported by Admin), then the global base styles.
import './legacy-styles/index.css'
import { Admin } from './Admin'
import '../../styles/global.css'

export default function AdminRoute() {
  return <Admin />
}
