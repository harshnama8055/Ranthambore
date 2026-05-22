# Ranthambhore booking starter

## Folder layout
- `frontend` - customer Angular website
- `backend` - customer Spring Boot API
- `admin/frontend` - admin Angular dashboard
- `admin/backend` - admin Spring Boot API

## Run ports
- Customer frontend: Angular dev server
- Customer backend: `8080`
- Admin frontend: Angular dev server
- Admin backend: `8081`

## Notes
- The Angular projects were scaffolded and built successfully.
- The admin frontend uses a junction to the customer `node_modules` so it can build without a separate install.
- The Spring Boot backends are in-memory starters for safaris, hotels, bookings, and timetable management.
