import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import styles from './style';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import ImagePath from '../../../Assets/Images/ImagePath';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';

const Chore = ({navigation}) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {id: 1, title: 'Kitchen', image: ImagePath.Kitchen},
    {id: 2, title: 'Bathroom', image: ImagePath.Bathroom},
    {id: 3, title: 'Laundry', image: ImagePath.Machine},
    {id: 4, title: 'Living Room', image: ImagePath.Bedroom},
    {id: 5, title: 'Pets', image: ImagePath.Pet},
    {id: 6, title: 'Garden', image: ImagePath.Flower},
  ];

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
        <Image source={item.image} />
        <Text style={styles.text}>{item.title}</Text>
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
          data={categories}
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
