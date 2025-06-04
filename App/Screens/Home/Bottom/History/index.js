import React, {useMemo} from 'react';
import {View, Text, FlatList, ScrollView, Dimensions} from 'react-native';
import {useSelector} from 'react-redux';
import moment from 'moment';
import styles from './style';
import {LineChart} from 'react-native-gifted-charts';
import {COLORS} from '../../../../Assets/Themes';

const screenWidth = Dimensions.get('window').width;
const chartPadding = 32;

const History = () => {
  const categories = useSelector(state => state.pointsHistory.pointsList || []);

  const transformedCategories = useMemo(
    () =>
      categories.map(item => ({
        id: item.id,
        title: moment(item.earned_at).format('MMM DD, YYYY'),
        member: item.player.first_name,
        chores: item.chore,
        numbers: item.earned_points.toString(),
        points: 'pts',
      })),
    [categories],
  );

  const data = useMemo(() => {
    let last7Days = [];
    for (let i = 6; i >= 0; i--) {
      last7Days.push({
        date: moment().subtract(i, 'days').format('YYYY-MM-DD'),
        label: moment().subtract(i, 'days').format('ddd'),
        value: 0,
      });
    }

    categories.forEach(item => {
      const earnedDate = moment(item.earned_at).format('YYYY-MM-DD');
      const dayEntry = last7Days.find(d => d.date === earnedDate);
      if (dayEntry) {
        dayEntry.value += item.earned_points;
      }
    });

    return last7Days;
  }, [categories]);

  const Legend = ({color, label}) => (
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
      <View
        style={{
          width: 10,
          height: 10,
          backgroundColor: color,
          borderRadius: 5,
          marginRight: 6,
        }}
      />
      <Text style={{fontSize: 12, color: '#444'}}>{label}</Text>
    </View>
  );

  const renderItem = ({item}) => (
    <View style={styles.BoxContainer}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <Text style={styles.text}>{item.title}</Text>
        <Text style={styles.text}>{item.member}</Text>
        <Text style={styles.text}>{item.chores}</Text>
        <View style={styles.smallBox}>
          <Text style={styles.numbers}>{item.numbers}</Text>
          <Text style={styles.points}> {item.points}</Text>
        </View>
      </View>
    </View>
  );

  const renderChart = () => (
    <View
      style={{
        backgroundColor: COLORS.white,
        borderRadius: 16,
        paddingVertical: 20,
        paddingHorizontal: 10,
        marginTop: 10,
        marginHorizontal: 20,
      }}>
      <Text style={{fontSize: 16, fontWeight: '600', marginBottom: 10}}>
        Last 7 Days
      </Text>
      <LineChart
        data={data}
        curved
        thickness={4}
        color={COLORS.ParrotGreen}
        startFillColor="transparent"
        endFillColor="transparent"
        isAnimated
        dataPointsColor={COLORS.ParrotGreen}
        dataPointsTextFontSize={14}
        xAxisColor={'lightgrey'}
        yAxisColor="transparent"
        spacing={screenWidth * 0.11}
        yAxisTextStyle={{color: '#5a5a5a', fontSize: 12}}
        yAxisLabelWidth={20}
        stepHeight={60}
        noOfSections={3}
        width={screenWidth - chartPadding} // Dynamic width with some padding
        rulesType="solid"
        rulesColor={COLORS.lightgrey}
        rulesThickness={1}
        pointerConfig={{
          pointerStripHeight: 180,
          pointerStripColor: COLORS.grayScale,
          pointerStripWidth: 2,
          pointerColor: COLORS.grayScale,
          radius: 6,
          pointerLabelWidth: 100,
          pointerLabelHeight: 100,
          autoAdjustPointerLabelPosition: false,
          pointerLabelComponent: items => {
            // items = array with one object {value, label, date}
            const item = items[0];
            return (
              <View
                style={{
                  height: 100,
                  width: 100,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: 'white',
                    fontSize: 14,
                    marginBottom: 6,
                    textAlign: 'center',
                  }}>
                  {item.label}
                </Text>

                <View
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 6,
                    borderRadius: 16,
                    backgroundColor: COLORS.grayScale,
                  }}>
                  <Text
                    style={{
                      fontWeight: 'bold',
                      textAlign: 'center',
                      color: COLORS.white,
                    }}>
                    {'+' + item.value + 'pts'}
                  </Text>
                </View>
              </View>
            );
          },
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          marginTop: 16,
        }}>
        <Legend color="#7cd420" label="You" />
        <Legend color="#1b6ef3" label="Rosey" />
        <Legend color="#f3af19" label="Sahil" />
        <Legend color="#ff647c" label="Golo" />
      </View>
    </View>
  );

  return (
    <View style={styles.Container}>
      <ScrollView style={styles.Screen} showsVerticalScrollIndicator={false}>
        <View style={styles.Header}>
          <Text style={styles.headerName}>History</Text>
        </View>
        <Text style={styles.title}>Family Progress</Text>
        {renderChart()}

        <View
          style={{
            flexDirection: 'row',
            marginTop: 20,
            alignItems: 'center',
            marginHorizontal: 20,
          }}>
          <Text style={styles.headerTitle}>Score History</Text>
          <Text style={styles.days}>{'  '}Last 30 Days</Text>
        </View>
        <View style={styles.historyView}>
          <Text style={styles.text}>Date</Text>
          <Text style={[styles.text, {marginLeft: 40}]}>Member</Text>
          <Text style={styles.text}>Chores</Text>
          <Text style={styles.text}>Score</Text>
        </View>
        <FlatList
          data={transformedCategories.reverse()}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{paddingBottom: 20}}
        />
      </ScrollView>
    </View>
  );
};

export default History;
