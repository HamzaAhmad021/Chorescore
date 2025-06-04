import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import styles from './style';
import MenuBar from '../../../../Assets/Svg/MenuBar.svg';
import LinearGradient from 'react-native-linear-gradient';
import BoyPic from '../../../../Assets/Svg/BoyPic.svg';
import GirlPic from '../../../../Assets/Svg/GirlsPic.svg';
import StarIcon from 'react-native-vector-icons/AntDesign';
import DeleteIcon from '../../../../Assets/Svg/DeleteIcon.svg';
import EditIcon from '../../../../Assets/Svg/EditIcon.svg';
import CustomButton from '../../../../Components/CustomButton';
import {COLORS} from '../../../../Assets/Themes';
import {useSelector} from 'react-redux';
import {NavigationRoutes} from '../../../../Navigation/NavigationRoutes';

const Family = ({navigation}) => {
  const family = useSelector(state => state.userData.family);
  const user = useSelector(state => state.userData.user);

  const renderMemberItem = ({item}) => {
    return (
      <TouchableOpacity
        style={[
          styles.boxContainer,
          {
            borderColor: item?.id === user?.pk ? '#7ED957' : '#E0E0E0',
          },
        ]}>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{flexDirection: 'row'}}>
            <BoyPic />
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.memberName}>
                {'  '}
                {item?.first_name + ' ' + item?.last_name}
              </Text>
              {item?.id === user?.pk && (
                <Text style={styles.youText}>(You)</Text>
              )}
            </View>
          </View>
          {item?.id === user?.pk && (
            <StarIcon name="star" size={20} color={'#8BCB34'} />
          )}
          {!item?.id === user?.pk && (
            <View style={{flexDirection: 'row', gap: 8}}>
              <EditIcon />
              <DeleteIcon />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderGradient = () => (
    <LinearGradient
      end={{x: 1, y: 0}}
      colors={[COLORS.OffWhite, COLORS.LightSkyBlue]}
      style={{
        marginTop: 15,
        borderRadius: 15,
        marginHorizontal: 20,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 15,
        }}>
        <Text style={styles.morningText}>
          {family && family.length > 0
            ? `${family[0]?.name}’s Family`
            : 'Family'}
        </Text>
        <View style={styles.memberView}>
          <Text style={styles.amount}>
            {family && family.length > 0 ? family[0]?.members.length : 0}
          </Text>
          <Text style={styles.points}> members</Text>
        </View>
      </View>
    </LinearGradient>
  );

  return (
    <View style={styles.Container}>
      <View style={styles.Screen}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.navigate(NavigationRoutes.Setting)}>
            <MenuBar />
          </TouchableOpacity>
          <Text style={styles.title}>Family Management</Text>
        </View>
        {family && renderGradient()}
        <Text style={styles.text}>All Members</Text>
        <FlatList
          data={family && family.length > 0 ? family[0].members : []}
          keyExtractor={item => item?.id}
          renderItem={renderMemberItem}
          contentContainerStyle={{paddingBottom: 20, paddingHorizontal: 20}}
        />
      </View>
      <CustomButton
        title={'Invite Family Member'}
        extraStyle={styles.btnExtraStyle}
        textStyle={styles.btnTextStyle}
        Add={true}
        onPress={() => navigation.navigate(NavigationRoutes.InviteFamily)}
      />
    </View>
  );
};

export default Family;
