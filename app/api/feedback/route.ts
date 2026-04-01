import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Generate mock feedback data directly
    const feedback = [
      {
        id: '1',
        customerId: 'c1',
        customerName: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        feedback: 'Love the new dashboard! The analytics are so helpful for tracking our progress.',
        category: 'feature',
        sentiment: 'positive',
        priority: 'high',
        status: 'reviewed',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        customerId: 'c2',
        customerName: 'Mike Chen',
        email: 'mike.chen@company.com',
        feedback: 'The mobile app is a bit slow. Could use some optimization.',
        category: 'performance',
        sentiment: 'neutral',
        priority: 'medium',
        status: 'new',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      }
    ];

    const featureRequests = [
      {
        id: '1',
        title: 'Dark Mode Support',
        description: 'Add dark mode theme option for better user experience',
        customerId: 'c1',
        customerName: 'Sarah Johnson',
        moscowPriority: 'should',
        riceScore: {
          reach: 80,
          impact: 90,
          confidence: 85,
          effort: 60,
          score: 85
        },
        status: 'in-development',
        votes: 45,
        estimatedEffort: 8,
        businessValue: 85,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        title: 'Advanced Filtering',
        description: 'Add more filter options for better data analysis',
        customerId: 'c2',
        customerName: 'Mike Chen',
        moscowPriority: 'could',
        riceScore: {
          reach: 70,
          impact: 75,
          confidence: 80,
          effort: 50,
          score: 72
        },
        status: 'planned',
        votes: 23,
        estimatedEffort: 5,
        businessValue: 72,
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
      }
    ];

    const feedbackData = {
      feedback,
      featureRequests
    };

    return NextResponse.json({
      data: feedbackData,
      success: true,
      message: 'Feedback data retrieved successfully'
    });
  } catch (error) {
    console.error('Feedback API Error:', error);
    return NextResponse.json({
      data: null,
      success: false,
      error: 'Failed to retrieve feedback data'
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (type === 'feedback') {
      // Validate the feedback data
      if (!data.customerName || !data.email || !data.feedback) {
        return NextResponse.json({
          data: null,
          success: false,
          error: 'Missing required fields'
        }, { status: 400 });
      }

      const newFeedback = await dataService.addCustomerFeedback(data);
      return NextResponse.json({
        data: newFeedback,
        success: true,
        message: 'Feedback submitted successfully'
      });
    } else if (type === 'featureRequest') {
      // Validate the feature request data
      if (!data.title || !data.description) {
        return NextResponse.json({
          data: null,
          success: false,
          error: 'Missing required fields'
        }, { status: 400 });
      }

      const newRequest = await dataService.addFeatureRequest(data);
      return NextResponse.json({
        data: newRequest,
        success: true,
        message: 'Feature request submitted successfully'
      });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid request type' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Feedback POST Error:', error);
    return NextResponse.json({
      data: null,
      success: false,
      error: 'Failed to submit feedback'
    }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { id, type, updates } = await request.json();

    if (!id || !type || !updates) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    let updatedItem;
    if (type === 'feedback') {
      updatedItem = await dataService.updateCustomerFeedback(id, updates);
    } else if (type === 'featureRequest') {
      updatedItem = await dataService.updateFeatureRequest(id, updates);
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid request type' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedItem,
      message: 'Item updated successfully'
    });
  } catch (error) {
    console.error('Feedback PUT Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update item' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { id, type } = await request.json();

    if (!id || !type) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (type === 'feedback') {
      await dataService.deleteCustomerFeedback(id);
    } else if (type === 'featureRequest') {
      await dataService.deleteFeatureRequest(id);
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid request type' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error) {
    console.error('Feedback DELETE Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete item' },
      { status: 500 }
    );
  }
}
