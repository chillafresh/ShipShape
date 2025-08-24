# **App Name**: ShipShape

## Core Features:

- User Authentication: Login authentication to restrict access and associate actions with users.
- Truck Creation: Form to input truck details (Vendor, Program, Site, BOL, PO) to create new truck entries.
- Barcode Generation: Barcode generation for the Truck ID using JsBarcode library.
- Truck Search: A tool to identify existing trucks using various search parameters.
- Item Receiving: Form for item receiving, including fields for Credit status, Condition, and Item barcode, and Camera integration when credit applies.
- Camera Integration: Utilize browser capabilities for live camera preview and image capture using getUserMedia() and ImageCapture API.
- Offline queue: Background Sync for queueing submits when offline.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to evoke trust, security, and efficiency.
- Background color: Very light blue (#E8EAF6), nearly white.
- Accent color: Violet (#9575CD) for interactive elements.
- Body and headline font: 'Inter', a sans-serif font, for a modern, objective feel. 
- Simple, geometric icons to represent actions and status.
- Clean and structured layout with clear visual hierarchy.
- Subtle transitions for form updates, e.g., the "Item received!" banner.