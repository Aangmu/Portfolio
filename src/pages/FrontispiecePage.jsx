// FrontispiecePage.jsx – the portrait page that faces the title page.
// ("Frontispiece" is the old name for an author portrait at the front of a book.)

import PhotoFrame from '../components/common/PhotoFrame.jsx'
import portrait from '../assets/images/padma-portrait.webp'
import { personalInfo } from '../data/personalInfo.js'

function FrontispiecePage() {
  return (
    <div className="frontispiece">
      <PhotoFrame
        src={portrait}
        alt={`Portrait of ${personalInfo.name}`}
        caption={personalInfo.location}
      />
    </div>
  )
}

export default FrontispiecePage
