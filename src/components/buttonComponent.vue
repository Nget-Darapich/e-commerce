<template>
    <button class="custom-button" :style="{ backgroundColor: promotion.buttonColor}">
        <div class="button-content">
            <p>Shop Now</p>
            <span>→</span>
        </div>
    </button>
</template>
<script lang="ts">
export default {
    name: 'ButtonComponent',
    props: {
        promotion: {
            type: Object,
            required: true,
        }
    }
}
</script>
<style scoped>
.custom-button {
    width: 120px;
    height: 40px;
    font-weight: 600;
    padding: 5px 20px;
    border: none;
    border-radius: 5px;
    color: #fff;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: background-color 0.3s;
}
.custom-button:hover {
    background-color: #555;
}
.button-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.button-content p {
    margin: 0;

}   
.button-content span {
    font-size: 16px;
}
</style>