import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import styles from './style';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import {APIRoutes} from '../../../Api/ApiRoutes';
import {Enum} from '../../../Constants/Enum';
import {getRequest} from '../../../Api/NetworkCalls';
import LoaderOverlay from '../../../Components/LoaderOverlay';
import Icon from 'react-native-vector-icons/FontAwesome';

const Chore = ({navigation}) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(false); // 1. Add loading state

  useEffect(() => {
    categoryAPI();
  }, []);

  const categoryAPI = async () => {
    setLoading(true); // 2. Set loading true before API call
    await getRequest(APIRoutes.Category)
      .then(response => {
        if (response?.status === Enum.success_status) {
          console.log('response->', response?.data);
          setCategoryData(response?.data ?? []);
        } else {
          alert(Enum.something_wrong);
        }
      })
      .catch(error => {
        alert(
          error?.status === 403
            ? error?.response?.data?.detail
            : 'Please check your credentials.',
        );
      })
      .finally(() => setLoading(false)); // 3. Set loading false after request finishes
  };

  const renderItem = ({item}) => {
    const isSelected = selectedCategory === item.id;
    const hasImage = item?.image && item?.image !== '';

    return (
      <TouchableOpacity
        style={[
          styles.BoxContainer,
          {
            borderColor: isSelected ? '#7ED957' : '#E0E0E0',
            backgroundColor: isSelected ? '#F1FFE5' : '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
          },
        ]}
        onPress={() => {
          navigation.navigate(NavigationRoutes.Category, {
            chores: item?.pointItems,
          });
        }}>
        {hasImage ? (
          <Image
            source={{uri: item.image}}
            style={{
              width: 55,
              height: 55,
              borderRadius: 8,
              resizeMode: 'cover',
            }}
          />
        ) : (
          <View
            style={{
              width: 55,
              height: 55,
              borderRadius: 8,
              backgroundColor: '#E0E0E0',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon name="image" size={24} color="#888" />
          </View>
        )}
        <Text style={styles.text}>{item?.name ?? ''}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.Container}>
      {loading && <LoaderOverlay />}
      <View style={styles.Screen}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <LeftIcon name="left" size={25} />
          </TouchableOpacity>
          <Text style={styles.headerName}>{'  '}Categories</Text>
        </View>

        <Text style={styles.header}>Choose a category</Text>

        <FlatList
          data={categoryData}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{
            justifyContent: 'space-between',
            marginTop: 15,
          }}
        />
      </View>
    </View>
  );
};

export default Chore;
