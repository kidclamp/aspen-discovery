<?php
require_once ROOT_DIR . '/sys/Account/UserNotification.php';
require_once ROOT_DIR . '/sys/Account/UserNotificationToken.php';
require_once ROOT_DIR . '/sys/CurlWrapper.php';
class FirebaseNotification extends DataObject {

    public function sendPushNotification($body, $devicetoken, $userId, $notificationType) : void {
		die("sendPushNotification not implemented yet");
    }
	public function sendTestPushNotification($title, $body, $devicetoken) : array
	{
		die("sendTestPushNotification not implemented yet");
		return [];
	}

	public function getNotificationReceipt($reciept) : void
	{
		die("getNotificationReceipt not implemented yet");
	}

	public function getTestPushNotificationReceipt($reciept) : array
	{
		die("getTestPushNotificationReceipt not implemented yet");
		return [];
	}

    function sendFCMessage($accessToken, $projectId, $deviceToken)
	{
        // TODO replace aspen-pwa-test with a project 
		$url = "https://fcm.googleapis.com/v1/projects/aspen-pwa-test/messages:send";
		$message = [
			'message' => [
				'token' => $deviceToken,
				'notification' => [
					"title" => "Hello from Aspen Discovery",
					"body" => "This notification sent from within Aspen Discovery"
				]
			]
		];

		$ch = curl_init();
		curl_setopt_array($ch, [
			CURLOPT_URL => $url,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_POST => true,
			CURLOPT_POSTFIELDS => json_encode($message),
			CURLOPT_HTTPHEADER => [
				'Authorization: Bearer ' . $accessToken,
				'Content-Type: application/json'
			]
		]);

		$response = curl_exec($ch);
		$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
		curl_close($ch);

		return json_decode($response, true);
	}
}
