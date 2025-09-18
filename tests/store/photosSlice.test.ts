jest.mock('@react-native-async-storage/async-storage');
import photosReducer, { fetchPhotos, searchPhotosAsync, fetchPhotoById, toggleFavorite, setFavorites } from '../../store/slices/photosSlice';

const mockPhoto = {
  id: 1,
  albumId: 1,
  title: 'Test Photo',
  url: 'https://example.com/photo.jpg',
  thumbnailUrl: 'https://example.com/thumb.jpg',
};

describe('photosSlice', () => {
  describe('reducers', () => {
    it('should add photo to favorites when toggling a non-favorite', () => {
  const initialState = { favorites: [], items: [], currentPhoto: null, status: "idle" as const, error: null, page: 0, hasMore: true };
      const nextState = photosReducer(initialState, toggleFavorite(mockPhoto));
      expect(nextState.favorites).toHaveLength(1);
      expect(nextState.favorites[0].id).toBe(mockPhoto.id);
    });

    it('should remove photo from favorites when toggling an existing favorite', () => {
  const initialState = { favorites: [mockPhoto], items: [], currentPhoto: null, status: "idle" as const, error: null, page: 0, hasMore: true };
      const nextState = photosReducer(initialState, toggleFavorite(mockPhoto));
      expect(nextState.favorites).toHaveLength(0);
    });

    it('should set favorites with setFavorites', () => {
  const initialState = { favorites: [], items: [], currentPhoto: null, status: "idle" as const, error: null, page: 0, hasMore: true };
      const favs = [mockPhoto];
      const nextState = photosReducer(initialState, setFavorites(favs));
      expect(nextState.favorites).toEqual(favs);
    });
  });

  describe('extraReducers', () => {
    describe('fetchPhotos', () => {
      it('should handle pending state', () => {
        // TODO: Test pending state
      });

      it('should handle fulfilled state on initial load', () => {
        // TODO: Test fulfilled state for initial load
      });

      it('should handle fulfilled state on subsequent loads', () => {
        // TODO: Test fulfilled state for subsequent loads
      });

      it('should handle rejected state', () => {
        // TODO: Test rejected state
      });
    });

    describe('searchPhotosAsync', () => {
      it('should handle pending state', () => {
        // TODO: Test pending state
      });

      it('should handle fulfilled state and not disable hasMore', () => {
        // TODO: Test that hasMore is not set to false
      });

      it('should handle rejected state', () => {
        // TODO: Test rejected state
      });
    });

    describe('fetchPhotoById', () => {
      it('should handle pending state', () => {
        // TODO: Test pending state
      });

      it('should handle fulfilled state', () => {
        // TODO: Test fulfilled state
      });

      it('should handle rejected state', () => {
        // TODO: Test rejected state
      });
    });
  });
});
