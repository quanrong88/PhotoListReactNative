import photosReducer, { fetchPhotos, searchPhotosAsync, fetchPhotoById } from '../../store/slices/photosSlice';

describe('photosSlice', () => {
  describe('reducers', () => {
    // TODO: Add tests for reducers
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
