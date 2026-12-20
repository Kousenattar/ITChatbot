package com.chatbot.IT;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/promt")
public class Controller {

    private final GeminiService geminiService;

    public Controller(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @GetMapping
    public String hello(){

        return "Hello World!";
    }

    @PostMapping
    public String getPrompt(@RequestBody String prompt) {

        if(prompt.equals("") || prompt.length() == 0){
            return "Message is Empty";
        }
        if(prompt.length() >400){
            return "Message is too long";
        }

        System.out.println(prompt);
        return  geminiService.answer(prompt);

    }




}
