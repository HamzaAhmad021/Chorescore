import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import styles from './style';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import CustomButton from '../../../Components/CustomButton';

const Category = ({navigation}) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {id: 1, title: 'Wash Dishes', numbers: '+10', points: 'pts'},
    {id: 2, title: 'Empty Dishwasher', numbers: '+6', points: 'pts'},
    {id: 3, title: 'Clean Counters', numbers: '+5', points: 'pts'},
    {id: 4, title: 'Take Out Trash', numbers: '+3', points: 'pts'},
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
        onPress={() => setSelectedCategory(item.id)}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text style={styles.text}>{item.title}</Text>
          <View
            style={[
              styles.smallBox,
              {
                backgroundColor: isSelected ? '#8BCB34' : '#EAF8F4',
              },
            ]}>
            <Text style={styles.numbers}>{item.numbers}</Text>
            <Text style={styles.points}> {item.points}</Text>
          </View>
        </View>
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
          <Text style={styles.headerName}>{'  '}Category</Text>
        </View>

        <Text style={styles.header}>Choose a Chore</Text>

        <FlatList
          data={categories}
          renderItem={renderItem}
          contentContainerStyle={{paddingBottom: 20}}
        />
      </View>
      <CustomButton
        title={'+ Add Score'}
        extraStyle={styles.btnExtraStyle}
        textStyle={styles.btnTextStyle}
      />
    </View>
  );
};

export default Category;
