import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("songs", "routes/songs.tsx"),
  route("musicians", "routes/musicians.tsx"),
  route("bands", "routes/bands.tsx"),
  route("devotionals", "routes/devotionals.tsx"),
  route("scales", "routes/scales.tsx"),
  route("create/song", "routes/create-song.tsx"),
  route("settings", "routes/settings.tsx"),
] satisfies RouteConfig;
