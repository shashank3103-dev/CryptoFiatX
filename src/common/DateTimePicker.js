/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-native/no-inline-styles */
import DateTimePicker from '@react-native-community/datetimepicker';
import React from 'react';
import {View} from 'react-native';

export default function DateTimePickerModal(props) {
  const {
    mode,
    onDateSelectChange,
    value,
    show,
    disableFutureDate = false,
    display = 'default',
  } = props;

  console.log('Show', show);

  const onChange = (event, selectedDate) => {
    if (event.type === 'set') {
      const currentDate = selectedDate;
      onDateSelectChange(currentDate);
    } else {
      onDateSelectChange();
    }
  };

  return (
    <View>
      {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={value}
          mode={mode}
          is24Hour={false}
          onChange={onChange}
          display={display}
        />
      )}
    </View>
  );
}
