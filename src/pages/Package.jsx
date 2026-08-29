// Individual package detail pages are no longer used.
// The full comparison table is shown on the main /packages page.
import { Navigate } from 'react-router-dom'

export default function Package() {
  return <Navigate to="/packages" replace />
}
