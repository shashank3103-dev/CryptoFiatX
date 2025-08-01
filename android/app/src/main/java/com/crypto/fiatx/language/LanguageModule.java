package com.crypto.fiatx.language;


import static android.app.PendingIntent.getActivity;

import android.content.Context;
import android.content.SharedPreferences;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class LanguageModule extends ReactContextBaseJavaModule {
    public LanguageModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "LanguageChange";
    }



    @ReactMethod
    public void forceRTL(Boolean aBoolean) {
        SharedPreferences sharedPref = getCurrentActivity().getPreferences(Context.MODE_PRIVATE);
        SharedPreferences.Editor editor = sharedPref.edit();
        editor.putBoolean("language", aBoolean);
        editor.apply();

    }
}