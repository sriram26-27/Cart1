import React from 'react'
import './About.css'

function About() {
    const team = [
        {
            name: 'Sarah Johnson',
            role: 'CEO & Founder',
            emoji: '👩‍💼',
            bio: 'Visionary leader with 15+ years in e-commerce'
        },
        {
            name: 'Mike Chen',
            role: 'CTO',
            emoji: '👨‍💻',
            bio: 'Tech expert building scalable solutions'
        },
        {
            name: 'Emma Davis',
            role: 'Head of Marketing',
            emoji: '👩‍🎓',
            bio: 'Creative strategist driving growth'
        },
        {
            name: 'James Wilson',
            role: 'Customer Success',
            emoji: '👨‍💼',
            bio: 'Dedicated to customer satisfaction'
        }
    ]

    const values = [
        {
            icon: '🎯',
            title: 'Quality First',
            description: 'We prioritize quality in every product and service we offer'
        },
        {
            icon: '🤝',
            title: 'Customer Centric',
            description: 'Your satisfaction is our top priority'
        },
        {
            icon: '🚀',
            title: 'Innovation',
            description: 'Constantly evolving to serve you better'
        },
        {
            icon: '🌍',
            title: 'Sustainability',
            description: 'Committed to environmental responsibility'
        }
    ]

    return (
        <div className="about">
            {/* Hero Section */}
            <section className="about-hero">
                <h1>About ShopHub</h1>
                <p>Your trusted destination for quality products and exceptional service</p>
            </section>

            {/* Story Section */}
            <section className="story">
                <div className="story-content">
                    <h2>Our Story</h2>
                    <p>
                        ShopHub was founded in 2020 with a simple mission: to make shopping easier, faster, and more enjoyable for everyone. What started as a small startup has grown into a thriving e-commerce platform serving thousands of customers worldwide.
                    </p>
                    <p>
                        We believe in the power of technology to transform the shopping experience. Our team is passionate about curating the best products, offering competitive prices, and providing exceptional customer service.
                    </p>
                </div>
                <div className="story-stats">
                    <div className="stat">
                        <h3>50K+</h3>
                        <p>Happy Customers</p>
                    </div>
                    <div className="stat">
                        <h3>10K+</h3>
                        <p>Products</p>
                    </div>
                    <div className="stat">
                        <h3>150+</h3>
                        <p>Partners</p>
                    </div>
                    <div className="stat">
                        <h3>4.8★</h3>
                        <p>Average Rating</p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values">
                <h2>Our Values</h2>
                <div className="values-grid">
                    {values.map((value, index) => (
                        <div key={index} className="value-card">
                            <div className="value-icon">{value.icon}</div>
                            <h3>{value.title}</h3>
                            <p>{value.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <section className="team">
                <h2>Meet Our Team</h2>
                <div className="team-grid">
                    {team.map((member, index) => (
                        <div key={index} className="team-member">
                            <div className="member-avatar">{member.emoji}</div>
                            <h3>{member.name}</h3>
                            <p className="role">{member.role}</p>
                            <p className="bio">{member.bio}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <h2>Join Our Growing Community</h2>
                <p>Discover why thousands of customers trust ShopHub for their shopping needs</p>
                <button className="cta-btn">Start Shopping</button>
            </section>
        </div>
    )
}

export default About;