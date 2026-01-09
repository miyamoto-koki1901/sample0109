import streamlit as st
import pandas as pd
import plotly.express as px

# Page Configuration
st.set_page_config(page_title="Attendance Manager", layout="wide", page_icon="🏫")

# Initialize Mock Database in Session State
if 'attendance_data' not in st.session_state:
    st.session_state['attendance_data'] = [
        {"Student": "Alice Johnson", "Present": 45, "Absent": 2},
        {"Student": "Bob Smith", "Present": 30, "Absent": 15},
        {"Student": "Charlie Brown", "Present": 48, "Absent": 0},
        {"Student": "Diana Prince", "Present": 40, "Absent": 5}
    ]

# Helper function to process data
def get_dataframe():
    df = pd.DataFrame(st.session_state['attendance_data'])
    if not df.empty:
        df['Total Classes'] = df['Present'] + df['Absent']
        df['Attendance Rate (%)'] = (df['Present'] / df['Total Classes'] * 100).round(2)
    return df

# Sidebar Navigation
st.sidebar.header("System Navigation")
role = st.sidebar.radio("Select Role", ["Admin Dashboard", "Student Portal"])

# --- ADMIN ROLE ---
if role == "Admin Dashboard":
    st.title("Admin Dashboard 📊")
    st.markdown("Manage student records and view class performance analytics.")

    # 1. Input Section
    with st.expander("✏️ Update / Add Attendance Record", expanded=True):
        c1, c2, c3 = st.columns([2, 1, 1])
        with c1:
            name_input = st.text_input("Student Name")
        with c2:
            present_input = st.number_input("Days Present", min_value=0, step=1)
        with c3:
            absent_input = st.number_input("Days Absent", min_value=0, step=1)

        if st.button("Save Record", type="primary"):
            if name_input:
                # Update logic: Remove existing entry if match found, then add new
                new_data = [d for d in st.session_state['attendance_data'] if d['Student'] != name_input]
                new_data.append({"Student": name_input, "Present": present_input, "Absent": absent_input})
                st.session_state['attendance_data'] = new_data
                st.success(f"Record for '{name_input}' successfully updated!")
            else:
                st.error("Student Name is required.")

    # 2. View Data & Analytics
    df = get_dataframe()
    
    st.divider()
    col_data, col_chart = st.columns([1, 2])

    with col_data:
        st.subheader("Class Register")
        st.dataframe(df.style.highlight_max(axis=0, subset=['Attendance Rate (%)']), use_container_width=True)

    with col_chart:
        st.subheader("Attendance Analytics")
        if not df.empty:
            # Plotly Bar Chart
            fig = px.bar(
                df, 
                x='Student', 
                y='Attendance Rate (%)', 
                color='Attendance Rate (%)',
                color_continuous_scale='Teal',
                range_y=[0, 100],
                text='Attendance Rate (%)',
                title="Student Attendance Performance"
            )
            st.plotly_chart(fig, use_container_width=True)
        else:
            st.info("No data available to display chart.")

# --- STUDENT ROLE ---
elif role == "Student Portal":
    st.title("Student Portal 🎓")
    st.markdown("Track your personal attendance progress.")
    
    df = get_dataframe()
    
    if not df.empty:
        student_names = df['Student'].unique()
        selected_student = st.selectbox("🔍 Find your name", student_names)
        
        if selected_student:
            # Fetch specific student record
            record = df[df['Student'] == selected_student].iloc[0]
            rate = record['Attendance Rate (%)']
            
            st.divider()
            
            # Metrics Row
            m1, m2, m3 = st.columns(3)
            m1.metric("Total Classes", record['Total Classes'])
            m2.metric("Days Present", record['Present'], delta=f"{int(record['Present'])} days")
            m3.metric("Current Rate", f"{rate}%", delta_color="normal" if rate >= 75 else "inverse")
            
            # Visual Progress
            st.subheader("Attendance Goal (75%)")
            st.progress(int(rate) if rate <= 100 else 100)
            
            if rate < 75:
                st.error(f"⚠️ Warning: Your attendance is below the 75% threshold by {75 - rate:.2f}%.")
            else:
                st.success("✅ You are meeting the attendance requirements. Keep it up!")
    else:
        st.warning("No class data available. Please contact the administrator.")