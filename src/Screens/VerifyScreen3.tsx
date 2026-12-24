
import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  StatusBar,
} from 'react-native';

type VerifyScreen3Props = {
  onNext: () => void;
};

const VerifyScreen3 = ({onNext}: VerifyScreen3Props) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const inputRefs = useRef<Array<TextInput | null>>([]);

 
  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    } else if (!value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

 
  const handleResend = () => {
    setOtp(['', '', '', '']);
    inputRefs.current[0]?.focus();
    console.log('Resend OTP pressed');
  };

  
  const handleNext = () => {
    const enteredOtp = otp.join('');

    if (enteredOtp.length !== 4) {
      console.log('Please enter the 4-digit OTP');
      return;
    }

    console.log('OTP entered:', enteredOtp);
    onNext();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>Verify Code</Text>

      <Text style={styles.subtitle}>
        We just sent a 4-digit verification code to
        {'\n'}+1 000 000 000. Enter the code in the box
        {'\n'}below to continue.
      </Text>

     
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => {
              inputRefs.current[index] = ref;
            }}
            style={[
              styles.otpBox,
              focusedIndex === index && styles.otpBoxFocused,
            ]}
            value={digit}
            onChangeText={value => handleOtpChange(value, index)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
            selectTextOnFocus
          />
        ))}
      </View>

      
      <View style={styles.resendContainer}>
        <Text style={styles.resendText}>
          Didn't receive the code?
        </Text>

        <Pressable onPress={handleResend}>
          <Text style={styles.resendButton}> Resend Code</Text>
        </Pressable>
      </View>

     
           <View style={styles.bottomContainer}>
             <Pressable
               style={styles.button}
               onPress={() => onNext()}
               >
               <Text style={styles.buttonText}>Next</Text>
             </Pressable>
           </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#351044',
    paddingHorizontal: 25,
    paddingTop: 100,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#E6D6EF',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 40,
    lineHeight: 24,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },

  otpBox: {
    flex: 1,
    height: 60,
    backgroundColor: '#351044.',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#808080',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#351044',
  },

  otpBoxFocused: {
    borderColor: '#FF0000',
    borderWidth: 2,
  },

  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  resendText: {
    fontSize: 15,
    color: '#FFFFFF',
  },

  resendButton: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#55E9F0',
    textDecorationLine: 'underline',
  },

  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 50,
  },

  button: {
    height: 60,
    backgroundColor: '#55E9F0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#17283A',
  },
});

export default VerifyScreen3;
