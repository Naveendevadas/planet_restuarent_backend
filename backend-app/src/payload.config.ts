import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

// ✅ IMPORT COLLECTIONS
import { Users } from './collections/Users'
import { Customers } from './collections/Customers'
// import { Tables } from './collections/Tables'
import { Media } from './collections/Media'
import Menu from './collections/Menu'
// import Orders from './collections/Orders'
// import { Reviews } from './collections/Reviews'
// import { Reservations } from './collections/Reservations'
// import Parking from './collections/Parking'
import Restaurant from './collections/Restaurant'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  // ✅ ADMIN PANEL
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },

  // ✅ VERY IMPORTANT (frontend connection)
  serverURL: 'http://localhost:3000',

  cors: [
    'http://localhost:5173', // ✅ Vite frontend (most common)
    'http://localhost:3001', // optional
    'http://localhost:3000', // backend نفسه
  ],

  csrf: [
    'http://localhost:5173',
    'http://localhost:3001',
  ],

  // ✅ YOUR COLLECTIONS
  collections: [
    Users,
    Customers,
    // Tables,
    Media,
    Menu,
    // Orders,
    // Reviews,
    // Reservations,
    // Parking,
    Restaurant,
  ],

  // ✅ EDITOR
  editor: lexicalEditor(),

  // ✅ SECRET
  secret: process.env.PAYLOAD_SECRET || 'mysecret',

  // ✅ TYPES
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  // ✅ DATABASE
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),

  // ✅ IMAGE PROCESSING
  sharp,

  plugins: [],
})