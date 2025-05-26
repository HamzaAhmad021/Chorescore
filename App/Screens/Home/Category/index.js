/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import styles from './style';
import LeftIcon from 'react-native-vector-icons/AntDesign';
import CustomButton from '../../../Components/CustomButton';
import {useDispatch, useSelector} from 'react-redux';
import {
  getRequest,
  postRequest,
} from '../../../Api/NetworkCalls';
import {APIRoutes} from '../../../Api/ApiRoutes';
import {Enum} from '../../../Constants/Enum';
import {NavigationRoutes} from '../../../Navigation/NavigationRoutes';
import {
  setPoints,
  setPointsList,
} from '../../../Redux/slicers/pointsHistorySlice';
import LoaderOverlay from '../../../Components/LoaderOverlay';

const Category = ({navigation, route}) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const choresList = route.params?.chores;
  const user = useSelector(state => state.userData.user);
  const family = useSelector(state => state.userData.family);
  const dispatch = useDispatch();

  const handlePointsUpdate = async () => {
    if (!selectedCategory) {
      return;
    }
    try {
      setLoading(true);
      const body = {
        chore_id: 'cd444e23-4e76-4419-8210-cff2784d448c',
        // family: {
        //   name: family.length > 0 ? family[0].name : '',
        //   id: family.length > 0 ? family[0].id : '',
        // },
        // player: {
        //   first_name: user?.first_name,
        //   last_name: user?.last_name,
        // },
        earned_points: Number(selectedCategory?.points),
        earned_at: new Date().toISOString(),
      };
      await postRequest(APIRoutes.createPoints, body)
        .then(response => {
          if (response?.status === Enum.success_create_status) {
            fetchPoints(user);
          } else {
            alert(Enum.something_wrong);
          }
        })
        .catch(error => {
          console.log(JSON.stringify(error));

          alert(
            error?.status === 403
              ? error?.response?.data?.detail
              : 'Please check your credentials.',
          );
        });
    } catch (error) {
      setLoading(false);
      console.log('try error->', JSON.stringify(error));
    }
  };

  const fetchPoints = async user => {
    try {
      const response = await getRequest(APIRoutes.pointScoreboard);

      const userPoints = response?.data?.totals?.[user?.pk]?.total_points;

      if (userPoints !== undefined && userPoints !== null) {
        dispatch(setPoints(userPoints));
      }
      await fetchPointsHistory();
    } catch (error) {
      setLoading(false);
      console.error('Failed to fetch points:', error);
    }
  };

  const fetchPointsHistory = async () => {
    try {
      const response = await getRequest(APIRoutes.createPoints);

      const userPointsList = response?.data;
      if (userPointsList) {
        dispatch(setPointsList(userPointsList));
      }
      setLoading(false);
      navigation.reset({
        index: 0,
        routes: [{name: NavigationRoutes.BottomNavigation}],
      });
    } catch (error) {
      setLoading(false);
      console.error('Failed to fetch points List:', error);
    }
  };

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

  return (
    <View style={styles.Container}>
      {loading && <LoaderOverlay />}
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
