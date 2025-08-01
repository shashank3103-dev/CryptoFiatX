/* eslint-disable no-shadow */
/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';
import {FlatList, Image, Modal, TouchableOpacity, View} from 'react-native';
import KMText, {
  medium,
  interRegular,
  interSemiBold,
  small,
} from '../components/KMText';
import {KMTextInput} from '../components/KMTextInput';
import {CLOSE_DIALOG} from '../images/pngIcons';
import {
  APP_THEME_COLOR,
  BLACK,
  GRAY_200,
  GRAY_400,
  RED,
  WHITE,
} from '../utils/Colors';

export default function CommonDialog(props) {
  const {
    dialogVisible,
    setDialogVisible,
    onSelectedItem,
    title,
    data,
    height = '70%',
  } = props;

  const [selectedJob, setSelecetdJob] = useState(data[0]);
  const [comment, setComment] = useState('');
  const [commentError, setCommentError] = useState(false);

  const renderItem = ({item, index}) => (
    <View>
      {console.log('item:::', item?.id == 4)}
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => setSelecetdJob(item)}
        style={{
          borderRadius: 10,
          padding: 10,
          paddingStart: 10,
          backgroundColor: WHITE,
          flexDirection: 'row',
        }}>
        <KMText
          size={medium}
          fontType={interRegular}
          color={BLACK}
          style={{textAlign: 'left', flex: 1}}>
          {item.name}
        </KMText>
        {item?.value !== undefined ? (
          <KMText
            size={medium}
            fontType={interSemiBold}
            color={BLACK}
            style={{textAlign: 'left', flex: 1}}>
            {item.value}
          </KMText>
        ) : (
          <View
            style={{
              width: 15,
              height: 15,
              borderWidth: 2,
              borderRadius: 7.5,
              backgroundColor:
                selectedJob?.id == item?.id ? APP_THEME_COLOR : WHITE,
              borderColor: APP_THEME_COLOR,
            }}
          />
        )}
      </TouchableOpacity>
      {selectedJob?.id == item?.id && item?.id == 4 ? (
        <View>
          <View
            style={[
              {
                borderRadius: 15,
                padding: 2,
                borderWidth: 1,
                borderColor: GRAY_400,
                marginHorizontal: 10,
                marginTop: 10,
                height: 80,
              },
            ]}>
            <KMTextInput
              value={comment}
              placeHolderText={'Comment'}
              onChange={text => {
                setComment(text);
              }}
              isBackground={false}
            />
          </View>
          {commentError && (
            <KMText
              size={small}
              fontType={interRegular}
              color={RED}
              style={{textAlign: 'left', marginHorizontal: 20, marginTop: 6}}>
              {'Please add comment'}
            </KMText>
          )}
        </View>
      ) : null}
    </View>
  );

  const renderSeparator = () => (
    <View
      style={{
        backgroundColor: GRAY_200,
        height: 0.5,
      }}
    />
  );

  return (
    <Modal
      visible={dialogVisible}
      transparent={true}
      animationType={'fade'}
      onRequestClose={() => {
        dialogVisible;
      }}>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          backgroundColor: 'rgba(52, 52, 52, 0.6)',
        }}>
        <View
          style={{
            backgroundColor: '#fff',
            width: height,
            borderRadius: 14,
            elevation: 4,
            flexDirection: 'column',
            paddingBottom: 6,
          }}>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: APP_THEME_COLOR,
              padding: 7,
              borderTopLeftRadius: 14,
              borderTopEndRadius: 14,
              alignItems: 'center',
            }}>
            <KMText
              size={medium}
              fontType={interSemiBold}
              color={WHITE}
              style={{textAlign: 'center', width: '85%'}}>
              {title}
            </KMText>
            <TouchableOpacity
              style={{margin: 10}}
              activeOpacity={1}
              onPress={() => setDialogVisible(false)}>
              <Image
                source={CLOSE_DIALOG}
                style={{tintColor: WHITE, width: 20, height: 20}}
              />
            </TouchableOpacity>
          </View>

          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ItemSeparatorComponent={renderSeparator}
          />
          {onSelectedItem && (
            <View style={{alignItems: 'center'}}>
              <View
                style={{
                  backgroundColor: APP_THEME_COLOR,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 90,
                  marginTop: 20,
                  marginBottom: 10,
                }}>
                <KMText
                  size={small}
                  fontType={interRegular}
                  color={WHITE}
                  onPress={() => {
                    if (selectedJob.id == 4) {
                      if (comment.length == 0) {
                        setCommentError(true);
                      } else {
                        setCommentError(false);
                        selectedJob.comment = comment;
                        onSelectedItem(selectedJob);
                      }
                    } else {
                      selectedJob.comment = comment;
                      onSelectedItem(selectedJob);
                    }
                  }}>
                  Submit
                </KMText>
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}
