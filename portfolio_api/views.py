from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

@api_view(['GET'])
def portfolio_info(request):
    """
    API endpoint to get basic portfolio information
    """
    data = {
        'name': 'Marcos Gomez',
        'title': 'Developer',
        'message': 'Welcome to my portfolio!',
        'status': 'API connected successfully'
    }
    return Response(data, status=status.HTTP_200_OK)

@api_view(['GET'])
def projects(request):
    """
    API endpoint to get portfolio projects
    """
    # This would normally come from a database
    projects_data = [
        {
            'id': 1,
            'title': 'Project 1',
            'description': 'Description of project 1',
            'technologies': ['Python', 'Django', 'React']
        },
        {
            'id': 2,
            'title': 'Project 2',
            'description': 'Description of project 2',
            'technologies': ['JavaScript', 'Node.js', 'Express']
        }
    ]
    return Response(projects_data, status=status.HTTP_200_OK)
