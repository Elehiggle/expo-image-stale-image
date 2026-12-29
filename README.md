# expo-image keeps an older image on Android

When an `expo-image` view gets two sources in quick succession, it can keep the image of the first one.

Expo SDK 59, `expo-image` 59.0.5, React Native 0.89.1, new architecture.

## Run

```sh
npm ci
npx expo run:android --variant release
```

## Steps

1. Wait until the three images at the top are visible. They put all images into the memory cache.
2. Tap **Show 2, then 3**. The source changes to image 2, and a layout effect changes it to image 3.

**Expected:** all 20 tiles show image 3 (blue).

**Actual:** the tiles show image 2 (green) and stay that way.

Tap **Reset to 1** to try again.
