from django.db import models

# Create your models here.
class StudentModel(models.Model):
    name = models.CharField(50)
    father = models.CharField(50)
    mother = models.CharField(50)
    age = models.IntegerField()
    percentage = models.IntegerField()
    
