export const STUDIOS_CHANNEL = {
  name: "Flowst Studios",
  handle: "@useflowst",
  url: "https://www.youtube.com/@useflowst",
  subscribeUrl: "https://www.youtube.com/@useflowst?sub_confirmation=1",
  uploadsPlaylistId: "UU2yrNfxVMkdmQCSxvY15K_A",
} as const;

export interface StudioVideo {
  id: string;
  title: string;
  watchUrl: string;
  thumbnailUrl: string;
  duration: string;
}

export const FEATURED_STUDIO_VIDEO: StudioVideo = {
  id: "r3otjYXYnWA",
  title: "Meet the Flowst Agents! | Welcome to Flowst Studios",
  watchUrl: "https://www.youtube.com/watch?v=r3otjYXYnWA",
  thumbnailUrl: "https://i.ytimg.com/vi/r3otjYXYnWA/maxresdefault.jpg",
  duration: "3:06",
};
