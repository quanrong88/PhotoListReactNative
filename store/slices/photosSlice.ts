import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getPhotos, searchPhotos, getPhotoItem, Photo } from '../../api/apiService';

const PAGE_SIZE = 20;

import AsyncStorage from '@react-native-async-storage/async-storage';

interface PhotosState {
  items: Photo[];
  currentPhoto: Photo | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  page: number;
  hasMore: boolean;
  favorites: Photo[];
}

// Async thunk for fetching a paginated list of photos
export const fetchPhotos = createAsyncThunk<
  { photos: Photo[], page: number, reset: boolean },
  { page: number, reset?: boolean },
  { rejectValue: string }
>(
  'photos/fetchPhotos',
  async ({ page, reset = false }, { rejectWithValue }) => {
    try {
  const start = reset ? 0 : page * PAGE_SIZE;
  const response = await getPhotos(start, PAGE_SIZE);
      return { photos: response, page: reset ? 1 : page + 1, reset };
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.toString());
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

// Async thunk for searching photos
/**
 * Async thunk for searching photos based on a query string.
 *
 * Dispatches an asynchronous action that calls the `searchPhotos` function with the provided query.
 * Returns an array of `Photo` objects on success.
 * If an error occurs, it returns a rejected value containing the error message.
 *
 * @param query - The search query string used to find photos.
 * @returns A promise that resolves to an array of `Photo` objects or rejects with an error message.
 */
export const searchPhotosAsync = createAsyncThunk<
  Photo[],
  string,
  { rejectValue: string }
>(
  'photos/searchPhotos',
  async (query, { rejectWithValue }) => {
    try {
      const response = await searchPhotos(query);
      return response;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.toString());
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

// Async thunk for fetching a single photo item
export const fetchPhotoById = createAsyncThunk<
  Photo,
  number,
  { rejectValue: string }
>(
  'photos/fetchPhotoById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getPhotoItem(id);
      return response;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.toString());
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

const initialState: PhotosState = {
  items: [],
  currentPhoto: null,
  status: 'idle',
  error: null,
  page: 0,
  hasMore: true,
  favorites: [],
};

const photosSlice = createSlice({
  name: 'photos',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<Photo>) {
      const photo = action.payload;
      const exists = state.favorites.some(fav => fav.id === photo.id);
      if (exists) {
        state.favorites = state.favorites.filter(fav => fav.id !== photo.id);
      } else {
        state.favorites.push(photo);
      }
      AsyncStorage.setItem('favoritePhotos', JSON.stringify(state.favorites));
    },
    setFavorites(state, action: PayloadAction<Photo[]>) {
      state.favorites = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Reducers for fetchPhotos
      .addCase(fetchPhotos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPhotos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const { photos, page, reset } = action.payload;
        state.items = reset ? photos : [...state.items, ...photos];
        state.page = page;
  state.hasMore = photos.length === PAGE_SIZE;
      })
      .addCase(fetchPhotos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? null;
      })
      // Reducers for searchPhotosAsync
      .addCase(searchPhotosAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(searchPhotosAsync.fulfilled, (state, action: PayloadAction<Photo[]>) => {
  state.status = 'succeeded';
  state.items = action.payload;
      })
      .addCase(searchPhotosAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? null;
      })
      // Reducers for fetchPhotoById
      .addCase(fetchPhotoById.pending, (state) => {
        state.status = 'loading';
        state.currentPhoto = null;
      })
      .addCase(fetchPhotoById.fulfilled, (state, action: PayloadAction<Photo>) => {
        state.status = 'succeeded';
        state.currentPhoto = action.payload;
      })
      .addCase(fetchPhotoById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? null;
      });
  },
});


// Thunk to load favorites from AsyncStorage
export const loadFavorites = () => async (dispatch: any) => {
  try {
    const favs = await AsyncStorage.getItem('favoritePhotos');
    if (favs) {
      dispatch(photosSlice.actions.setFavorites(JSON.parse(favs)));
    }
  } catch (e) {
    // ignore
  }
};

export const { toggleFavorite, setFavorites } = photosSlice.actions;
export default photosSlice.reducer;