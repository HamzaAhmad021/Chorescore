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

const membersData = [
  {
    id: '1',
    name: 'Nobert',
    isYou: true,
    icon: <BoyPic />,
  },
  {
    id: '2',
    name: 'Rosey',
    isYou: false,
    icon: <GirlPic />,
  },
  {
    id: '3',
    name: 'Sahil',
    isYou: false,
    icon: <BoyPic />,
  },
];

const Family = () => {
  const [selectedMemberId, setSelectedMemberId] = useState(null);

  const renderMemberItem = ({item}) => {
    const isSelected = selectedMemberId === item.id;

    return (
      <TouchableOpacity
        onPress={() => setSelectedMemberId(item.id)}
        style={[
          styles.boxContainer,
          {
            borderColor: isSelected ? '#7ED957' : '#E0E0E0',
            backgroundColor: isSelected ? '#F1FFE5' : '#FFFFFF',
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
            {item.icon}
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.memberName}>
                {'  '}
                {item.name}
              </Text>
              {item.isYou && <Text style={styles.youText}>(You)</Text>}
            </View>
          </View>
          {item.isYou && <StarIcon name="star" size={20} color={'#8BCB34'} />}
          {!item.isYou && (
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
        width: '100%',
        borderRadius: 15,
        marginTop: 15,
        padding: 20,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text style={styles.morningText}>Smith’s Family</Text>
        <View style={styles.memberView}>
          <Text style={styles.amount}> {membersData.length}</Text>
          <Text style={styles.points}> members</Text>
        </View>
      </View>
    </LinearGradient>
  );

  return (
    <View style={styles.Container}>
      <View style={styles.Screen}>
        <View style={styles.header}>
          <TouchableOpacity>
            <MenuBar />
          </TouchableOpacity>
          <Text style={styles.title}>Family Management</Text>
        </View>
        {renderGradient()}
        <Text style={styles.text}>All Members</Text>
        <FlatList
          data={membersData}
          keyExtractor={item => item.id}
          renderItem={renderMemberItem}
          contentContainerStyle={{paddingBottom: 20}}
        />
      </View>
      <CustomButton
        title={'Invite Family Member'}
        extraStyle={styles.btnExtraStyle}
        textStyle={styles.btnTextStyle}
        Add={true}
      />
    </View>
  );
};

export default Family;
