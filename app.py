import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go

# Page Configuration
st.set_page_config(
    page_title="Interactive Pitch Deck",
    page_icon="🚀",
    layout="wide"
)

# Custom CSS for styling
st.markdown("""
    <style>
    .main-header {font-size: 3rem; color: #4F8BF9; text-align: center;}
    .sub-header {font-size: 1.5rem; color: #555; text-align: center;}
    .metric-card {background-color: #f0f2f6; padding: 20px; border-radius: 10px; text-align: center;}
    </style>
""", unsafe_allow_html=True)

# Sidebar Navigation
st.sidebar.image("https://placehold.co/200x80?text=Logo", use_container_width=True)
st.sidebar.title("Pitch Navigation")
selection = st.sidebar.radio(
    "Go to section:",
    ["Title Slide", "The Problem", "The Solution", "Market Opportunity", "Business Model", "Financial Projections", "The Team"]
)

# --- SECTION: TITLE SLIDE ---
if selection == "Title Slide":
    st.markdown('<h1 class="main-header">🚀 Project Alpha</h1>', unsafe_allow_html=True)
    st.markdown('<p class="sub-header">Revolutionizing the Industry with AI-Driven Insights</p>', unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns([1, 2, 1])
    with col2:
        st.write("### Abstract")
        st.info(
            "We are bridging the gap between data complexity and actionable decision-making. "
            "Project Alpha provides a unified platform for real-time analytics."
        )
        st.button("Get Started")

# --- SECTION: THE PROBLEM ---
elif selection == "The Problem":
    st.header("The Problem")
    st.subheader("Why current solutions fail")
    
    col1, col2 = st.columns(2)
    with col1:
        st.image("https://placehold.co/600x400?text=Problem+Visualization", use_container_width=True)
    with col2:
        st.error("❌ 40% of time is wasted on data cleaning.")
        st.error("❌ Legacy systems are not scalable.")
        st.error("❌ High cost of ownership for fragmented tools.")
        
        st.write("Currently, businesses struggle to integrate siloed data, leading to delayed insights and lost revenue opportunities.")

# --- SECTION: THE SOLUTION ---
elif selection == "The Solution":
    st.header("The Solution")
    st.success("✅ An all-in-one platform for data ingestion, processing, and visualization.")
    
    col1, col2, col3 = st.columns(3)
    with col1:
        st.markdown("### ⚡ Speed")
        st.write("Process terabytes of data in seconds, not hours.")
    with col2:
        st.markdown("### 🔗 Integration")
        st.write("Connects with over 50+ existing enterprise tools.")
    with col3:
        st.markdown("### 🤖 Automation")
        st.write("AI agents handle repetitive reporting tasks.")

# --- SECTION: MARKET OPPORTUNITY ---
elif selection == "Market Opportunity":
    st.header("Market Opportunity")
    
    col1, col2 = st.columns([2, 1])
    
    with col1:
        # Mock Data for Market Size
        labels = ['SOM (Serviceable Obtainable Market)', 'SAM (Serviceable Available Market)', 'TAM (Total Addressable Market)']
        values = [50, 200, 1000]
        
        fig = go.Figure(data=[go.Bar(
            x=labels,
            y=values,
            marker_color=['#4F8BF9', '#83C9FF', '#C4E5FF'],
            text=values,
            textposition='auto',
        )])
        fig.update_layout(title_text='Market Size (in $ Billions)', yaxis_title="Value ($B)")
        st.plotly_chart(fig, use_container_width=True)
        
    with col2:
        st.markdown("### Key Drivers")
        st.markdown("- **CAGR**: 12.5% over next 5 years")
        st.markdown("- **Target Audience**: Enterprise Fintech & Healthcare")
        st.markdown("- **Timing**: Regulatory shifts require new compliance tools now.")

# --- SECTION: BUSINESS MODEL ---
elif selection == "Business Model":
    st.header("Business Model")
    st.write("We operate on a tiered B2B SaaS subscription model.")
    
    pricing_data = pd.DataFrame({
        "Tier": ["Starter", "Pro", "Enterprise"],
        "Price": ["$99/mo", "$499/mo", "Custom"],
        "Users": ["Up to 5", "Up to 50", "Unlimited"],
        "Support": ["Email", "Priority", "Dedicated Agent"]
    })
    st.table(pricing_data)

# --- SECTION: FINANCIAL PROJECTIONS ---
elif selection == "Financial Projections":
    st.header("Financial Projections")
    
    # Mock Financial Data
    years = [2024, 2025, 2026, 2027, 2028]
    revenue = [0.5, 2.1, 5.5, 12.0, 25.0]
    costs = [0.6, 1.8, 3.5, 6.0, 10.0]
    
    df_fin = pd.DataFrame({
        "Year": years,
        "Revenue ($M)": revenue,
        "Costs ($M)": costs
    })
    
    fig_fin = px.line(df_fin, x="Year", y=["Revenue ($M)", "Costs ($M)"], markers=True, title="5-Year Revenue Projection")
    st.plotly_chart(fig_fin, use_container_width=True)
    
    st.caption("Break-even point projected for Q3 2025.")

# --- SECTION: THE TEAM ---
elif selection == "The Team":
    st.header("The Team")
    
    col1, col2, col3 = st.columns(3)
    with col1:
        st.image("https://placehold.co/150x150?text=CEO", width=150)
        st.write("**Jane Doe**")
        st.caption("CEO & Founder. Ex-Google.")
    with col2:
        st.image("https://placehold.co/150x150?text=CTO", width=150)
        st.write("**John Smith**")
        st.caption("CTO. PhD in AI from MIT.")
    with col3:
        st.image("https://placehold.co/150x150?text=COO", width=150)
        st.write("**Alice Johnson**")
        st.caption("COO. MBA Harvard.")

# Footer
st.sidebar.markdown("---")
st.sidebar.info("Interested? Contact us at invest@projectalpha.com")