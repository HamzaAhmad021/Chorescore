/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import styles from './style';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import CustomButton from '../../../Components/CustomButton';
import {useSelector} from 'react-redux';
import {postRequest, putRequest} from '../../../Api/NetworkCalls';
import {APIRoutes} from '../../../Api/ApiRoutes';
import {Enum} from '../../../Constants/Enum';
import { NavigationRoutes } from '../../../Navigation/NavigationRoutes';

const Category = ({navigation, route}) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const choresList = route.params?.chores;
  const user = useSelector(state => state.userData.user);
  const family = useSelector(state => state.userData.family);
  const renderItem = ({item}) => {
    const isSelected = selectedCategory === item;
    return (
      <TouchableOpacity
        style={[
          styles.BoxContainer,
          {
            borderColor: isSelected ? '#7ED957' : '#E0E0E0',
            backgroundColor: isSelected ? '#F1FFE5' : '#FFFFFF',
          },
        ]}
        onPress={() => setSelectedCategory(item)}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{width: '75%'}}>
            <Text style={styles.text}>{item.name}</Text>
            <Text style={styles.descrip}>{item.description}</Text>
          </View>
          <View
            style={[
              styles.smallBox,
              {
                backgroundColor: isSelected ? '#8BCB34' : '#EAF8F4',
              },
            ]}>
            <Text style={{color: 'black'}}>+</Text>
            <Text style={styles.points}>{item.points}</Text>
            <Text style={styles.pts}> pts</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  console.log(user);
  const handlePointsUpdate = async () => {
    if (!selectedCategory) {
      return;
    }
    try {
      const body = {
        chore: selectedCategory?.id || '',
        family: {
          name: family.length > 0 ? family[0].name : '',
          id: family.length > 0 ? family[0].id : '',
        },
        player: {
          first_name: user?.first_name,
          last_name: user?.last_name,
        },
        earned_points: selectedCategory?.points,
        earned_at: new Date().toISOString(),
      };
      await postRequest(APIRoutes.createPoints, body)
        .then(response => {
          console.log(JSON.stringify(response));
          if (response?.status === Enum.success_status) {
            navigation.reset({
              index: 0,
              routes: [{name: NavigationRoutes.BottomNavigation}],
            });
          } else {
            alert(Enum.something_wrong);
          }
        })
        .catch(error => {
          console.log(JSON.stringify('Error->', error));

          alert(
            error?.status === 403
              ? error?.response?.data?.detail
              : 'Please check your credentials.',
          );
        });
    } catch (error) {
      console.log('try error->', error);
    }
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
          data={choresList}
          renderItem={renderItem}
          contentContainerStyle={{paddingBottom: 20}}
        />
      </View>
      <CustomButton
        title={'+ Add Score'}
        extraStyle={styles.btnExtraStyle}
        textStyle={styles.btnTextStyle}
        onPress={handlePointsUpdate}
      />
    </View>
  );
};

export default Category;
