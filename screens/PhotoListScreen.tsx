import React, { useEffect, useCallback, useState } from 'react';
import {
  FlatList,
  TextInput,
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import debounce from 'lodash.debounce';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchPhotos, searchPhotosAsync, loadFavorites } from '../store/slices/photosSlice';
import PhotoItem from '../components/PhotoItem';
import { FontAwesome } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../styles/designSystem';
import commonStyles from '../styles/commonStyles';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { Photo } from '../api/apiService';

type Props = NativeStackScreenProps<RootStackParamList, 'PhotoList'>;

const PhotoListScreen = ({ navigation }: Props) => {
  const dispatch = useAppDispatch();
  const { items: photos, status, page, hasMore, favorites } = useAppSelector((state) => state.photos);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    // Initial load
    dispatch(fetchPhotos({ page: 0, reset: true }));
    dispatch(loadFavorites());
  }, [dispatch]);



  const handleSearch = useCallback(
    debounce((text: string) => {
      if (text.trim() === '') {
        // When search is cleared, reset to paginated photo list
        dispatch(fetchPhotos({ page: 0, reset: true }));
      } else {
        dispatch(searchPhotosAsync(text));
      }
    }, 400),
    [dispatch]
  );

  const handleLoadMore = () => {
    if (hasMore && status !== 'loading') {
      dispatch(fetchPhotos({ page }));
    }
  };

  const renderFooter = () =>
    status === 'loading' ? <ActivityIndicator style={commonStyles.loader} color={colors.primary[500]} /> : null;

  const renderItem = ({ item }: { item: Photo }) => {
    const isFavorite = favorites.some(fav => fav.id === item.id);
    return (
      <TouchableOpacity onPress={() => navigation.navigate('PhotoDetail', { id: item.id })}>
        <PhotoItem title={item.title} thumbnailUrl={item.thumbnailUrl} isFavorite={isFavorite} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.card} />
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.header}>Photos</Text>
          <TouchableOpacity
            onPress={() => setShowFavorites((prev) => !prev)}
            style={styles.heartButton}
            accessibilityLabel={showFavorites ? 'Show all photos' : 'Show favorites'}
          >
            <FontAwesome
              name={showFavorites ? 'heart' : 'heart-o'}
              size={24}
              color={'#000'}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.searchBox}>
          <FontAwesome name="search" size={16} color={colors.neutral[400]} style={styles.searchIcon} />
          <TextInput
            placeholder="Search photos..."
            placeholderTextColor={colors.neutral[400]}
            onChangeText={(text) => {
              setSearchTerm(text);
              handleSearch(text);
            }}
            value={searchTerm}
            style={styles.searchInput}
          />
        </View>  
        
        <FlatList
          data={showFavorites ? favorites : photos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          onEndReached={showFavorites ? undefined : handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={showFavorites ? undefined : renderFooter}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.card,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing[3],
    backgroundColor: colors.background.card,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing[3],
    position: 'relative',
  },
  heartButton: {
    padding: spacing[2],
  },
  header: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold as 'bold',
    color: colors.neutral[900],
    marginBottom: spacing[3],
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[100],
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    marginBottom: spacing[3],
  },
  searchIcon: {
    marginRight: spacing[2],
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSize.base,
    color: colors.neutral[900],
    fontFamily: typography.fontFamily.primary,
  },
});

export default PhotoListScreen;