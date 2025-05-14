import React from 'react';
import {View, Text, FlatList, ScrollView} from 'react-native';
import styles from './style';
import {LineChart} from 'react-native-gifted-charts';
import {COLORS} from '../../../../Assets/Themes';

const History = () => {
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

  const categories = [
    {
      id: 1,
      title: 'Apr 13, 2025',
      member: 'Allison',
      chores: 'Wash Dishes',
      numbers: '10',
      points: 'pts',
    },
    {
      id: 2,
      title: 'Apr 15, 2025',
      member: 'Mojo',
      chores: 'Empty Trash',
      numbers: '6',
      points: 'pts',
    },
    {
      id: 3,
      title: 'Apr 17, 2025',
      member: 'Laila',
      chores: 'Gardening',
      numbers: '5',
      points: 'pts',
    },
    {
      id: 4,
      title: 'Apr 18, 2025',
      member: 'Sahil',
      chores: 'Clean Counter',
      numbers: '3',
      points: 'pts',
    },
  ];

  const data = [
    {value: 0, label: 'Sun'},
    {value: 10, label: 'Mon'},
    {value: 100, label: 'Tue'},
    {value: 40, label: 'Wed'},
    {value: 60, label: 'Thu'},
    {value: 90, label: 'Fri'},
    {value: 250, label: 'Sat'},
  ];

  const renderItem = ({item}) => {
    return (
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
  };

  const renderChart = () => (
    <View
      style={{
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 20,
        marginTop: 10,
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
        dataPointsTextFontSize={80}
        xAxisColor={'lightgrey'}
        xAxisLabelTextStyle={{color: '#5a5a5a', fontSize: 12}}
        yAxisColor="transparent"
        yAxisTextStyle={{color: '#5a5a5a', fontSize: 12}}
        yAxisLabelWidth={30}
        noOfSections={2}
        width={300}
        rulesType="solid"
        rulesColor={COLORS.lightgrey}
        rulesThickness={1}
        pointerConfig={{
          pointerStripHeight: 160,
          pointerStripColor: COLORS.grayScale,
          pointerStripWidth: 2,
          pointerColor: COLORS.grayScale,
          radius: 6,
          pointerLabelWidth: 90,
          pointerLabelHeight: 90,
          autoAdjustPointerLabelPosition: false,
          pointerLabelComponent: items => {
            return (
              <View
                style={{
                  height: 90,
                  width: 100,
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: 'white',
                    fontSize: 14,
                    marginBottom: 6,
                    textAlign: 'center',
                  }}>
                  {items[0].date}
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
                    {'+' + items[0].value + 'pts'}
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
          }}>
          <Text style={styles.headerTitle}>Score History</Text>
          <Text style={styles.days}>{'  '}Last 30 Days</Text>
        </View>
        <View style={styles.historyView}>
          <Text style={styles.text}>Date</Text>
          <Text style={styles.text}>{'          '}Member</Text>
          <Text style={styles.text}>Chores</Text>
          <Text style={styles.text}>Score</Text>
        </View>
        <FlatList
          data={categories}
          renderItem={renderItem}
          contentContainerStyle={{paddingBottom: 20}}
        />
      </ScrollView>
    </View>
  );
};
export default History;
