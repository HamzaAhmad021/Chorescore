import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import styles from './style';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import ImagePath from '../../../Assets/Images/ImagePath';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import {APIRoutes} from '../../../Api/ApiRoutes';
import {Enum} from '../../../Constants/Enum';
import {getRequest} from '../../../Api/NetworkCalls';
import {useSelector} from 'react-redux';

const Chore = ({navigation}) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const categories = [
    {id: 1, title: 'Kitchen', image: ImagePath.Kitchen},
    {id: 2, title: 'Bathroom', image: ImagePath.Bathroom},
    {id: 3, title: 'Laundry', image: ImagePath.Machine},
    {id: 4, title: 'Living Room', image: ImagePath.Bedroom},
    {id: 5, title: 'Pets', image: ImagePath.Pet},
    {id: 6, title: 'Garden', image: ImagePath.Flower},
  ];

  useEffect(() => {
    categoryAPI();
  }, []);

  const categoryAPI = async () => {
    await getRequest(APIRoutes.Category)
      .then(response => {
        //console.log(response, 'djiuiuhui')
        if (response?.status === Enum.success_status) {
          setCategoryData(response?.data ?? []);
        } else {
          alert(Enum.something_wrong);
        }
      })
      .catch(error => {
        //console.log(error, 'errrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr')
        alert(
          error?.status === 403
            ? error?.response?.data?.detail
            : 'Please check your credentials.',
        );
      });
  };

  const renderItem = ({item}) => {
    const isSelected = selectedCategory === item.id;
    return (
      <TouchableOpacity
        style={[
          styles.BoxContainer,
          {
            borderColor: isSelected ? '#7ED957' : '#E0E0E0',
            backgroundColor: isSelected ? '#F1FFE5' : '#FFFFFF',
          },
        ]}
        onPress={() => {
          setSelectedCategory(item.id);
          navigation.navigate(NavigationRoutes.Category);
        }}>
        <Image source={{uri: item.image}} style={{width: 55, height: 55}} />
        <Text style={styles.text}>{item?.name ?? ''}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.Container}>
      <View style={styles.Screen}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <LeftIcon name="left" size={25} />
          </TouchableOpacity>
          <Text style={styles.headerName}>{'  '}Score a Chore</Text>
        </View>

        <Text style={styles.header}>Choose a category</Text>

        <FlatList
          data={categoryData}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{justifyContent: 'space-between', marginTop: 15}}
        />
      </View>
    </View>
  );
};

export default Chore;
