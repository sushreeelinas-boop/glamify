from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from api.serializers import RegisterSerializer,ContactSerializer,BlogSerializer, ServiceSerializer,BookingSerializer
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from django.contrib.auth.models import User
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from api.models import Contact,Blog,Service,Booking

# Create your views here.
@api_view(['POST'])
def register(request):
    
    serData = RegisterSerializer(data=request.data)
    
    if(serData.is_valid()):
        serData.save()
        
        return Response({
            "message":"Regsiter Successfully",
            "user":serData.data
        })
        
    return Response(serData.errors)

@api_view(['POST'])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    
    user = authenticate(
        username=username,
        password=password
    )
    
    if user:
       
       token, created = Token.objects.get_or_create(user=user) 
       
       return Response({
           "token":token.key,
           "username":user.username,
           "is_superuser": user.is_superuser
       })
    
    return Response({
        "message":"Invalid Cred"
    })
   
@api_view(["POST"])
def create_contact(request):
    serializer = ContactSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {
                "success": True,
                "message": "Contact submitted successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)      

@api_view(["GET"])
def get_contacts(request):
    contacts = Contact.objects.all()
    serializer = ContactSerializer(contacts, many=True)

    return Response(
        {
            "success": True,
            "count": contacts.count(),
            "data": serializer.data,
        }
    )
    
@api_view(["GET"])
def get_contact(request, pk):
    try:
        contact = Contact.objects.get(pk=pk)
    except Contact.DoesNotExist:
        return Response(
            {"success": False, "message": "Contact not found."},
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = ContactSerializer(contact)

    return Response(
        {
            "success": True,
            "data": serializer.data,
        }
    )
    
@api_view(["PUT"])
def update_contact(request, pk):
    try:
        contact = Contact.objects.get(pk=pk)
    except Contact.DoesNotExist:
        return Response(
            {"success": False, "message": "Contact not found."},
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = ContactSerializer(contact, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {
                "success": True,
                "message": "Contact updated successfully.",
                "data": serializer.data,
            }
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)   


@api_view(["DELETE"])
def delete_contact(request, pk):
    try:
        contact = Contact.objects.get(pk=pk)
    except Contact.DoesNotExist:
        return Response(
            {"success": False, "message": "Contact not found."},
            status=status.HTTP_404_NOT_FOUND,
        )

    contact.delete()

    return Response(
        {
            "success": True,
            "message": "Contact deleted successfully.",
        }
    ) 

@api_view(["POST"])
def create_blog(request):
    serializer = BlogSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {
                "success": True,
                "message": "Blog created successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def get_blogs(request):
    blogs = Blog.objects.all()
    serializer = BlogSerializer(blogs, many=True)

    return Response(
        {
            "success": True,
            "count": blogs.count(),
            "data": serializer.data,
        }
    )


@api_view(["GET"])
def get_blog(request, pk):
    try:
        blog = Blog.objects.get(id=pk)
    except Blog.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Blog not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = BlogSerializer(blog)

    return Response(
        {
            "success": True,
            "data": serializer.data,
        }
    )


@api_view(["PUT"])
def update_blog(request, pk):
    try:
        blog = Blog.objects.get(id=pk)
    except Blog.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Blog not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = BlogSerializer(blog, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "success": True,
                "message": "Blog updated successfully.",
                "data": serializer.data,
            }
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["DELETE"])
def delete_blog(request, pk):
    try:
        blog = Blog.objects.get(id=pk)
    except Blog.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Blog not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    blog.delete()

    return Response(
        {
            "success": True,
            "message": "Blog deleted successfully.",
        }
    )
    
    
# Create Service
@api_view(["POST"])
def create_service(request):
    serializer = ServiceSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "success": True,
                "message": "Service created successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Get All Services
@api_view(["GET"])
def get_services(request):
    services = Service.objects.all()

    serializer = ServiceSerializer(services, many=True)

    return Response(
        {
            "success": True,
            "count": services.count(),
            "data": serializer.data,
        }
    )


# Get Single Service
@api_view(["GET"])
def get_service(request, pk):
    try:
        service = Service.objects.get(id=pk)
    except Service.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Service not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = ServiceSerializer(service)

    return Response(
        {
            "success": True,
            "data": serializer.data,
        }
    )


# Update Service
@api_view(["PUT"])
def update_service(request, pk):
    try:
        service = Service.objects.get(id=pk)
    except Service.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Service not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = ServiceSerializer(
        service,
        data=request.data,
        partial=True,
    )

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "success": True,
                "message": "Service updated successfully.",
                "data": serializer.data,
            }
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Delete Service
@api_view(["DELETE"])
def delete_service(request, pk):
    try:
        service = Service.objects.get(id=pk)
    except Service.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Service not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    service.delete()

    return Response(
        {
            "success": True,
            "message": "Service deleted successfully.",
        }
    )    
    
    
# Create Booking
@api_view(["POST"])
def create_booking(request):
    serializer = BookingSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "success": True,
                "message": "Booking created successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Get All Bookings
@api_view(["GET"])
def get_bookings(request):
    bookings = Booking.objects.select_related("service").all()

    serializer = BookingSerializer(bookings, many=True)

    return Response(
        {
            "success": True,
            "count": bookings.count(),
            "data": serializer.data,
        }
    )


# Get Single Booking
@api_view(["GET"])
def get_booking(request, pk):
    try:
        booking = Booking.objects.select_related("service").get(id=pk)
    except Booking.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Booking not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = BookingSerializer(booking)

    return Response(
        {
            "success": True,
            "data": serializer.data,
        }
    )


# Update Booking
@api_view(["PUT"])
def update_booking(request, pk):
    try:
        booking = Booking.objects.get(id=pk)
    except Booking.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Booking not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = BookingSerializer(
        booking,
        data=request.data,
        partial=True,
    )

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "success": True,
                "message": "Booking updated successfully.",
                "data": serializer.data,
            }
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Delete Booking
@api_view(["DELETE"])
def delete_booking(request, pk):
    try:
        booking = Booking.objects.get(id=pk)
    except Booking.DoesNotExist:
        return Response(
            {
                "success": False,
                "message": "Booking not found.",
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    booking.delete()

    return Response(
        {
            "success": True,
            "message": "Booking deleted successfully.",
        }
    )    