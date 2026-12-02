package com.mispapeles.app;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

/**
 * While the app is closed or in the background, Android shows Firebase notifications by itself.
 * While the app is open, Firebase hands them here instead, so we show them ourselves.
 */
public class NewsMessagingService extends FirebaseMessagingService {
    @Override
    public void onMessageReceived(RemoteMessage msg) {
        RemoteMessage.Notification n = msg.getNotification();
        if (n == null) return;

        Intent open = new Intent(this, MainActivity.class)
            .putExtra(MainActivity.EXTRA_OPEN_NEWS, true)
            .addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent tap = PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        Notification note = new Notification.Builder(this, MainActivity.CHANNEL_NEWS)
            .setSmallIcon(R.drawable.ic_stat_news)
            .setColor(getColor(R.color.brand))
            .setContentTitle(n.getTitle())
            .setContentText(n.getBody())
            .setStyle(new Notification.BigTextStyle().bigText(n.getBody()))
            .setContentIntent(tap)
            .setAutoCancel(true)
            .build();
        try {
            getSystemService(NotificationManager.class).notify((int) System.currentTimeMillis(), note);
        } catch (SecurityException ignored) {
            // Notification permission was refused.
        }
    }

    @Override
    public void onNewToken(String token) {
        // We only use topics, so the device token itself is not needed.
    }
}
