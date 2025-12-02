<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$input = json_decode(file_get_contents("php://input"), true);
$userMessage = $input["message"] ?? "";

$apiKey = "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";

$url = "https://api.openai.com/v1/chat/completions";

$data = [
    "model" => "gpt-4o-mini",
    "messages" => [
        [
            "role" => "system",
            "content" => "Eres un chatbot jurídico especializado en la Constitución Política de Colombia de 1991. Responde de forma clara, con artículos cuando sea necesario, sin dar asesoría legal profesional."
        ],
        [
            "role" => "user",
            "content" => $userMessage
        ]
    ],
];

$options = [
    "http" => [
        "header"  => "Content-Type: application/json\r\n" .
                     "Authorization: Bearer $apiKey\r\n",
        "method"  => "POST",
        "content" => json_encode($data),
    ],
];

$context = stream_context_create($options);
$response = file_get_contents($url, false, $context);

echo $response;
