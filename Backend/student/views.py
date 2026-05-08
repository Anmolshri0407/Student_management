from django.shortcuts import render

from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import StudentModel
from .serializers import StudentSer


@api_view(['POST'])
def add(request):
    ser = StudentSer(data=request.data)
    if ser.is_valid():
        ser.save()
        return Response(ser.data)
    return Response({"message":"err is come"})
    
@api_view(['GET'])
def show(request):
    data = StudentModel.objects.all()
    ser = StudentSer(data, many = True)
    return Response(ser.data)

@api_view(['PUT'])
def update(request,id):
    data = StudentModel.objects.get(id = id)
    ser = StudentSer(data,data = request.data)
    if ser.is_valid():
        ser.save()
        return Response(ser.data)
    return Response({"message":"not update"})

@api_view(['DELETE'])
def remove(request,id):
    data = StudentModel.objects.get(id = id)
    data.delete()
    return Response({'message':'Deleted Successfully'})
    

