package com.sharenest.platform.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class BorrowRequestForm {

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "End date is required")
    private LocalDate endDate;

    @Size(max = 500)
    private String message;

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
