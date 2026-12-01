from django.db import models


class Contact(models.Model):
    STATUS_CHOICES = [
        ("new", "New"),
        ("contacted", "Contacted"),
        ("closed", "Closed"),
    ]

    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    subject = models.CharField(max_length=255)
    message = models.TextField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="new"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.name
    

class Blog(models.Model):
    CATEGORY_CHOICES = [
        ("hair-care", "Hair Care"),
        ("skin-care", "Skin Care"),
        ("bridal", "Bridal Makeup"),
        ("makeup", "Makeup"),
        ("nail-care", "Nail Care"),
        ("spa", "Spa & Wellness"),
        ("beauty-tips", "Beauty Tips"),
        ("trending", "Trending"),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField()
    tags = models.JSONField(default=list, blank=True)
    image_url = models.URLField(max_length=500)
    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title    
    

class Service(models.Model):
    CATEGORY_CHOICES = [
        ("hair", "Hair"),
        ("skin", "Skin"),
        ("makeup", "Makeup"),
        ("spa", "Spa"),
        ("nails", "Nails"),
        ("bridal", "Bridal"),
        ("facial", "Facial"),
        ("massage", "Massage"),
        ("waxing", "Waxing"),
    ]

    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES
    )

    title = models.CharField(max_length=200)

    description = models.TextField()

    image_url = models.URLField(max_length=500)

    service_name = models.CharField(max_length=200)

    duration = models.CharField(
        max_length=50,
        help_text="Example: 30 min, 90 min"
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    is_price_from = models.BooleanField(
        default=False,
        help_text="Enable for prices like ₹500+"
    )

    display_order = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "title"]

    def __str__(self):
        return f"{self.category} - {self.service_name}"    
    

class Booking(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("confirmed", "Confirmed"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    ]

    service = models.ForeignKey(
        Service,
        on_delete=models.CASCADE,
        related_name="bookings"
    )

    client_name = models.CharField(max_length=150)

    phone = models.CharField(max_length=20)

    booking_date = models.DateField()

    expected_time = models.TimeField()

    note = models.TextField(blank=True)

    message = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-booking_date", "-expected_time"]

    def __str__(self):
        return f"{self.client_name} - {self.service.service_name}"    