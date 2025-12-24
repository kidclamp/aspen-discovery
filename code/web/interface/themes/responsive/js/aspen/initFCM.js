import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js';
import { getMessaging } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-messaging-sw.js";
import { getToken } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-messaging.js";
//import '../lib/apisauce.min.js';

fetch("/API/SystemAPI?method=getFirebaseSettings").then(function (response) {
	return response.json();
}).then(function (data) {
	if(data.result?.success)
	{
		//do things for getting settings here. 
		console.log(data.result.settings);
		const firebaseConfig = data.result.settings;
		// Initialize Firebase
		const app = initializeApp(firebaseConfig);
		console.log(app);

		// Initialize Firebase Cloud Messaging and get a reference to the service
		const messaging = getMessaging(app);
		console.log(messaging);
		getToken(messaging, {vapidKey: firebaseConfig['vapidKey']}).then((currentToken) => {
			console.log(currentToken);
			if (currentToken) {
				// TODO send the token to your server and update the UI if necessary
				//https://firebase.google.com/docs/cloud-messaging/js/first-message#web
				//https://console.firebase.google.com/project/aspen-pwa-test/notification/compose
				console.log(currentToken);
				Notification.requestPermission().then((permission) => {
					if (permission === 'granted') {
					  console.log('Notification permission granted.');
					  // TODO change this to use UserAPI savePushNotification instead
					  //saveNotificationPushToken
					  // how do we get the device?
					  //const credentials = btoa(`23529000035676:1q1q!Q!Q`);
					  const credentials = btoa(`scrawnymoon:chillydragon`);
					  console.log(credentials);
					  const postData = {
						"username": "23529000035676",
						"password": "1q1q!Q!Q",
						"pushToken": currentToken,
						"deviceModel": "firebase test",
						"tokenType": "firebase"
					  }
					 
					  fetch("/API/UserAPI?method=saveNotificationPushToken", {
						method: "POST",
						headers: {
							'Authorization' : "Basic " + credentials,
							//"Content-Type" : "application/json",
							'Cache-Control' : 'no-cache'
						},
						body: new URLSearchParams(postData)
					  });
					}
				  });
			} else {
				//show permission request UI
				// QUESTION when do we get here? when is token falsey
				console.log('no registration token available. request permission to generate one.');
			}
		}).catch((err) => {
			console.log('an error occured while retrieving token. ', err);
		});
	}
	else {
		//we failed to get settings here. 
		console.log("We ran into a snag getting settings");
		console.log(data.result.error)
	}
});