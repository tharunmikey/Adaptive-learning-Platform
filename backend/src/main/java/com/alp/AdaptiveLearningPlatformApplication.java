package com.alp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;

/**
 * Adaptive Learning Platform Backend Application
 * 
 * Main entry point for the Spring Boot REST API service.
 * Provides educational analytics and personalized learning recommendations.
 * 
 * @author Development Team
 * @version 1.0.0
 * @since August 2026
 */
@SpringBootApplication
public class AdaptiveLearningPlatformApplication {

    /**
     * Application entry point
     * 
     * @param args Command line arguments
     */
    public static void main(String[] args) {
        SpringApplication.run(AdaptiveLearningPlatformApplication.class, args);
    }

    /**
     * Configure CORS (Cross-Origin Resource Sharing) filter
     * Allows requests from frontend and other services
     * 
     * @return CorsFilter configured with allowed origins and methods
     */
    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration corsConfiguration = new CorsConfiguration();
        corsConfiguration.setAllowCredentials(true);
        corsConfiguration.setAllowedOrigins(Arrays.asList(
            "http://localhost:3000",      // React frontend
            "http://127.0.0.1:3000",      // React frontend via IPv4 loopback
            "http://localhost:4200",      // Angular frontend
            "http://localhost:8100",      // Mobile app
            "http://127.0.0.1:8100"       // Mobile app via IPv4 loopback
        ));
        corsConfiguration.setAllowedHeaders(Arrays.asList(
            "Origin",
            "Access-Control-Request-Method",
            "Access-Control-Request-Headers",
            "Content-Type",
            "Authorization"
        ));
        corsConfiguration.setAllowedMethods(Arrays.asList(
            "GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"
        ));
        corsConfiguration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", corsConfiguration);
        return new CorsFilter(source);
    }

}
