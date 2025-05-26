/* eslint-disable react-hooks/exhaustive-deps */
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import MenuBar from '../../../../Assets/Svg/MenuBar.svg';
import ProfilePic from '../../../../Assets/Svg/ProfilePic.svg';
import styles from './style';
import LinearGradient from 'react-native-linear-gradient';
import StarIcon from 'react-native-vector-icons/AntDesign';
import CustomButton from '../../../../Components/CustomButton';
import BoyPic from '../../../../Assets/Svg/BoyPic.svg';
import GirlPic from '../../../../Assets/Svg/GirlsPic.svg';
import PlusPic from '../../../../Assets/Svg/PlusPic.svg';
import GoloPic from '../../../../Assets/Svg/Golo.svg';
import {NavigationRoutes} from '../../../../Navigation/NavigationRoutes';
import {COLORS} from '../../../../Assets/Themes';
import {useSelector} from 'react-redux';
import {getRequest} from '../../../../Api/NetworkCalls';
import {APIRoutes} from '../../../../Api/ApiRoutes';
import {useFocusEffect} from '@react-navigation/native';

const Dashboard = ({navigation}) => {
  const user = useSelector(state => state.userData.user);
  const family = useSelector(state => state.userData.family);
  const totalPoints = useSelector(state => state.pointsHistory.points);
  const [points, setPoints] = useState(0);
  const handleAddPress = () => {
    navigation.navigate(NavigationRoutes.Chore);
  };
  const [isLoadingPoints, setIsLoadingPoints] = useState(true);

  // const fetchPoints = async () => {
  //   try {
  //     setIsLoadingPoints(true);
  //     const response = await getRequest(APIRoutes.pointScoreboard);

  //     const userPoints = response?.data?.totals?.[user?.pk]?.total_points;

  //     if (userPoints !== undefined && userPoints !== null) {
  //       setPoints(userPoints);
  //     } else {
  //       setPoints(0);
  //     }
  //   } catch (error) {
  //     console.error('Failed to fetch points:', error);
  //     setPoints(0);
  //   } finally {
  //     setIsLoadingPoints(false);
  //   }
  // };

  // useFocusEffect(
  //   useCallback(() => {
  //     fetchPoints();
  //   }, []),
  // );

  useEffect(() => {
    if (totalPoints !== undefined && totalPoints !== null) {
      setPoints(totalPoints);
    }
  }, [totalPoints]);

  const memberData =
    Array.isArray(family?.[0]?.members) && family[0].members.length > 0
      ? family[0].members.map((member, index) => ({
          id: member.id,
          name: `${member.first_name} ${member.last_name}`,
          icon:
            index % 2 === 0 ? (
              <BoyPic width={55} height={55} />
            ) : (
              <GirlPic width={55} height={55} />
            ),
        }))
      : [];

  const familyMembers = [
    {
      id: '0',
      name: 'Add New',
      icon: <PlusPic width={55} height={55} />,
      isAddNew: true,
    },
    ...memberData,
  ];

  const leaderboardData = [
    {id: '1', name: 'You', score: 450, icon: <BoyPic />},
    {id: '2', name: 'Rosey', score: 170, icon: <GirlPic />},
    {id: '3', name: 'Sahil', score: 110, icon: <BoyPic />},
  ];

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={() => navigation.navigate(NavigationRoutes.Setting)}>
        <MenuBar />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.profileBack}
        onPress={() => navigation.navigate(NavigationRoutes.Profile)}>
        <ProfilePic />
      </TouchableOpacity>
    </View>
  );

  const renderBox = () => (
    <LinearGradient
      end={{x: 1, y: 0}}
      colors={[COLORS.OffWhite, COLORS.LightSkyBlue]}
      style={styles.linear}>
      <Text style={styles.name}>
        Hello, {user?.first_name} {user?.last_name}
      </Text>
      <Text style={styles.morningText}>Good Morning</Text>
      <View style={styles.innerContent}>
        <Text style={styles.name}>Your current score</Text>
        {points ? (
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <StarIcon name="star" size={20} color={'#FFC000'} />

            <Text style={styles.amount}> {points}</Text>
            <Text style={styles.points}> pts</Text>
          </View>
        ) : (
          <Text style={styles.points}>No Record Found</Text>
        )}
      </View>
      <CustomButton
        title={'+ Add Score'}
        extraStyle={styles.btnExtraStyle}
        textStyle={styles.textExtraStyle}
        onPress={handleAddPress}
      />
    </LinearGradient>
  );

  const renderLeaderBoard = () => (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
      }}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text style={styles.headerTitle}>LeaderBoard</Text>
        <Text style={styles.month}> Since Last month</Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate(NavigationRoutes.History)}>
        <Text style={styles.view}>View All</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.Container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor={COLORS.OffWhiteSmoke}
      />
      <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
        {renderHeader()}
        {renderBox()}
        {renderLeaderBoard()}
        <FlatList
          data={memberData}
          keyExtractor={item => item.id?.toString()}
          ListEmptyComponent={
            <Text style={{textAlign: 'center', marginTop: 20}}>
              No records found
            </Text>
          }
          renderItem={({item}) => (
            <TouchableOpacity style={styles.boyView}>
              <View style={styles.boy}>
                {item.icon}
                <Text style={styles.leaderName}> {item.name}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 20,
          }}>
          <Text style={styles.headerTitle}>Family Members</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate(NavigationRoutes.Family)}>
            <Text style={styles.view}>View All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={familyMembers}
          keyExtractor={item => item.id?.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.addView}
          ListEmptyComponent={
            <Text style={{textAlign: 'center', marginTop: 20}}>
              No records found
            </Text>
          }
          renderItem={({item}) => (
            <TouchableOpacity
              style={{alignItems: 'center', marginRight: 15}}
              onPress={() => {
                if (item.isAddNew) {
                  navigation.navigate(NavigationRoutes.InviteFamily);
                }
              }}>
              {item.icon}
              <Text style={styles.addText}> {item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </ScrollView>
    </View>
  );
};
export default Dashboard;
